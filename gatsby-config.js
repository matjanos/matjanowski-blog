process.removeAllListeners('warning');

module.exports = {
  siteMetadata: {
    title: `Kuba Matjanowski`,
    author: {
      name: `Kuba Matjanowski`,
    },
    description: `Kuba Matjanowski portfolio site`,
    siteUrl: `https://blog.matjanowski.pl`,
    social: {
      twitter: `matjanos`,
    },
    commentsSettings: {
      apiTemplate: "https://api.github.com/repos/{organisationName}/{repoName}/issues/{issueNo}/comments",
      organisationName: "matjanos",
      repoName: "matjanowski-blog"
    }
  },
  plugins: [
    `gatsby-plugin-image`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        path: `${__dirname}/content/blog`,
        name: `blog`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        path: `${__dirname}/content/assets`,
        name: `assets`,
      },
    },
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            resolve: `gatsby-remark-images`,
            options: {
              maxWidth: 630,
            },
          },
          {
            resolve: `gatsby-remark-responsive-iframe`,
            options: {
              wrapperStyle: `margin-bottom: 1.0725rem`,
            },
          },
          `gatsby-remark-prismjs`,
        ],
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      resolve: "gatsby-plugin-google-tagmanager",
      options: {
        id: "GTM-WN9CZ9L",
        includeInDevelopment: false,
        defaultDataLayer: {
          platform: "gatsby"
        }
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Kuba Matjanowski`,
        short_name: `Matjanowski`,
        start_url: `/`,
        background_color: `#ffffff`,
        theme_color: `#F0563D`,
        display: `minimal-ui`,
        icon: `content/assets/profile.jpg`,
      },
    },
    `gatsby-plugin-sitemap`,
    {
      resolve: `gatsby-plugin-feed`,
      options: {
        query: `
          {
            site {
              siteMetadata {
                title
                description
                siteUrl
              }
            }
          }
        `,
        feeds: [
          {
            serialize: ({ query: { site, allMarkdownRemark } }) => {
              return allMarkdownRemark.nodes.map(node => {
                const url = site.siteMetadata.siteUrl + node.fields.slug;
                return Object.assign({}, node.frontmatter, {
                  description: node.excerpt,
                  date: node.frontmatter.date,
                  url: url,
                  guid: url,
                  custom_elements: [{ "content:encoded": node.html }],
                })
              })
            },
            query: `
              {
                allMarkdownRemark(sort: { frontmatter: { date: DESC } }) {
                  nodes {
                    excerpt
                    html
                    fields {
                      slug
                    }
                    frontmatter {
                      title
                      date
                    }
                  }
                }
              }
            `,
            output: "/rss.xml",
            title: "Kuba Matjanowski Blog RSS Feed",
          },
        ],
      },
    },
  ],
}