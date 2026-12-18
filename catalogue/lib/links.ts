// External links used in the header and footer.

const REPOSITORY = "https://github.com/support-and-care/doc-for-maven";

export const links = {
  docs: "https://support-and-care.github.io/doc-for-maven/",
  repository: REPOSITORY,
  addPlugin: `${REPOSITORY}/blob/main/data/plugins.yaml`,
  editPlugins: `${REPOSITORY}/edit/main/data/plugins.yaml`,
  suggestChange: `${REPOSITORY}/issues/new`,
};

// Legal row of the footer. The labels are legal text: keep them verbatim.
export const apacheLinks = [
  { label: "How Apache Works", href: "https://www.apache.org/foundation/how-it-works/" },
  { label: "Foundation", href: "https://www.apache.org/" },
  { label: "Data Privacy", href: "https://privacy.apache.org/policies/privacy-policy-public.html" },
  { label: "Sponsoring Apache", href: "https://www.apache.org/foundation/sponsorship.html" },
  { label: "Thanks", href: "https://www.apache.org/foundation/thanks.html" },
];
