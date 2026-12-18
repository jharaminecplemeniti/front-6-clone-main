import { Helmet } from "react-helmet-async";

const SEO = ({
  title,
  description,
  canonical,
  noindex = false,
}) => {
  const siteName = "Žlica & začin";
  const defaultTitle = "Žlica & začin | Domaći recepti";
  const defaultDescription =
    "Otkrijte ukusne domaće recepte, ideje za kuhanje i inspiraciju za svaki dan.";

  const pageTitle = title
    ? `${title} | ${siteName}`
    : defaultTitle;

  const pageDescription = description || defaultDescription;

  return (
    <Helmet>
      <title>{pageTitle}</title>

      <meta
        name="description"
        content={pageDescription}
      />

      <meta
        name="robots"
        content={
          noindex
            ? "noindex, nofollow"
            : "index, follow"
        }
      />

      {canonical && (
        <link
          rel="canonical"
          href={canonical}
        />
      )}

      {/* Open Graph */}
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:type" content="website" />

      {canonical && (
        <meta property="og:url" content={canonical} />
      )}
    </Helmet>
  );
};

export default SEO;