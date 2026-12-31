---
date: 2026-12-22
authors:
  - marcphilipp
categories:
  - False statements about Maven
---

# False statements about Maven: Maven 4 forces your application onto Java 17

Many developers assume that the Java version Maven runs on has to match the Java version of the application it builds.
However, the two are independent: Maven running on Java 21 can build an application for Java 11, and (with toolchains) Maven running on Java 17 can compile and test with JDK 25.
Since Maven 4 requires Java 17, this assumption leads people to believe that upgrading Maven requires upgrading their application as well.
This post explains why that's not the case.

<!-- more -->

## One build – several Java versions

A build involves several Java versions and each of them can be configured separately:

| Java version | Where it comes from |
| --- | --- |
| The JDK that runs Maven and its plugins | `JAVA_HOME`, or the `java` command on your `PATH` |
| The version your classes are compiled for: language level, API and bytecode version | `maven.compiler.release` and `maven.compiler.testRelease` in the POM for main and test classes, respectively |
| The JDK that compiles the code, runs the tests and provides other tools such as `javadoc` | The JDK that runs Maven, unless a toolchain is configured |

The `Java version` line in the output of `mvn --version` shows the first one.
By default, Maven uses the same JDK to compile code and run tests, which is where the assumption comes from.

What Maven needs to run depends on its version: while Maven 3 runs on Java 8 or later, Maven 4 requires Java 17.

## Compiling for a specific Java version

The `maven.compiler.release` property sets the Java version your classes are compiled for, which can be older than the JDK that compiles them:

```xml
<properties>
  <maven.compiler.release>11</maven.compiler.release>
</properties>
```

The [compiler plugin](https://maven.apache.org/plugins/maven-compiler-plugin/) passes the value to `javac` as the `--release` option, which is available since JDK 9.
The compiler then accepts only the language features and the API of that Java version and writes bytecode for it.
Each JDK supports a limited range of older releases (see `javac --help`).

Many POMs still set `maven.compiler.source` and `maven.compiler.target` instead.
Those two properties only cover the language level and the bytecode version, but they don't check which APIs are called.
With `source` and `target` set to 8 on JDK 17, a call to `String.isBlank()` (added in Java 11) compiles and then fails with a `NoSuchMethodError` when the application runs on Java 8.
With `release` set to 8, the same call results in a compile error.
Therefore, you should replace these old properties with `maven.compiler.release`.

The test classes can also be compiled for a different Java version than the main classes.
The `maven.compiler.testRelease` property sets it, and when it's absent the value of `maven.compiler.release` applies to the tests as well:

```xml
<properties>
  <maven.compiler.release>11</maven.compiler.release>
  <maven.compiler.testRelease>17</maven.compiler.testRelease>
</properties>
```

With this configuration you ship Java 11 classes and can use the language features and API of Java 17 in your tests.
The JVM that runs the tests then has to be Java 17 or later.

## Compiling and testing with a different JDK

Compiling for Java 11 doesn't mean that the tests run on Java 11.
[Surefire](https://maven.apache.org/surefire/maven-surefire-plugin/) and [Failsafe](https://maven.apache.org/surefire/maven-failsafe-plugin/) start a separate JVM for the tests, and by default they take it from the JDK that runs Maven.
If Maven runs on Java 21 and `release` is 11, your classes are Java 11 bytecode but the tests execute on a Java 21 runtime.

For many projects that is good enough.
If you need the tests to run on the Java version your application targets, or if your application requires a newer Java version than the one Maven runs on, use a toolchain.
Toolchains let a build use a JDK other than the one that runs Maven.

The [toolchains plugin](https://maven.apache.org/plugins/maven-toolchains-plugin/) selects the JDK.
Add its `select-jdk-toolchain` goal to the build:

```xml
<plugin>
  <groupId>org.apache.maven.plugins</groupId>
  <artifactId>maven-toolchains-plugin</artifactId>
  <version>3.3.0</version>
  <executions>
    <execution>
      <goals>
        <goal>select-jdk-toolchain</goal>
      </goals>
    </execution>
  </executions>
</plugin>
```

Then set the version range of the JDK you want in the `toolchain.jdk.version` property:

```xml
<properties>
  <toolchain.jdk.version>[25,)</toolchain.jdk.version>
</properties>
```

The range `[25,)` stands for JDK 25 or later.
To get exactly JDK 25, use `[25,26)`.
To restrict the selection to one vendor, set the `toolchain.jdk.vendor` property to that name, for example `Eclipse Adoptium` for Temurin.

The `select-jdk-toolchain` goal detects the JDKs that are installed on the machine by itself.
It looks in well-known installation directories, for example those of [SDKMAN!](https://sdkman.io/) and [mise](https://mise.jdx.dev/), and at environment variables such as `JAVA25_HOME`.
Among the JDKs that match the version range it prefers LTS versions.
Plugins that support toolchains, among them the compiler plugin, Surefire, Failsafe and the [Javadoc plugin](https://maven.apache.org/plugins/maven-javadoc-plugin/), then use the tools of the selected JDK instead of those of the JDK that runs Maven.
If the JDK that runs Maven already matches the range, the goal selects no toolchain and the build proceeds as usual.
If no installed JDK matches, the goal fails the build.

The plugin's older `toolchain` goal doesn't detect anything.
Instead, it selects from the JDKs declared in `~/.m2/toolchains.xml`, so every developer machine and CI runner needs that file with the correct paths in it.
With `select-jdk-toolchain`, available since version 3.2.0 of the plugin, the configuration in the POM is enough as long as a matching JDK is installed in a well-known location.

To see which JDKs the plugin finds on your machine, run:

```bash
mvn toolchains:display-discovered-jdk-toolchains
```

## Conclusion

The JDK that runs Maven doesn't need to match the Java version of your application.
The `maven.compiler.release` property decides which Java version your classes are compiled for, and `maven.compiler.testRelease` does the same for your tests.
When compiling or testing requires a different JDK, the toolchains plugin finds one on the machine and selects it, without changing how you start Maven.
That also holds for Maven 4: it needs Java 17 to run, but JDK 17 can still compile for Java 8, so your application doesn't have to move to Java 17.
You can therefore upgrade Maven and the JDK it runs on independently of the Java version your application targets.

## Next steps

- [Setting the `--release` of the Java compiler](https://maven.apache.org/plugins/maven-compiler-plugin/examples/set-compiler-release.html): how the compiler plugin handles the option, including builds that still have to run on JDK 8
- [Guide to using toolchains](https://maven.apache.org/guides/mini/guide-using-toolchains.html): the `toolchains.xml` format and the plugins that support toolchains
- [JDK discovery mechanism](https://maven.apache.org/plugins/maven-toolchains-plugin/toolchains/jdk-discovery.html): where the toolchains plugin looks for JDKs and how it chooses between them
