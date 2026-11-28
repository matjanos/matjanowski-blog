import React from "react"
import { graphql, PageProps } from "gatsby"

import Layout from "../components/layout"
import SEO from "../components/seo"
import PostsList from "../components/posts-list"

type DataProps = {
    site: {
        buildTime: string
    }
}

const Blog: React.FC<PageProps<DataProps>> = ({
    data,
    location
}) => (
    <Layout title="Blog" location={location}>
        <h1>Blog</h1>
        <PostsList data={data} />
    </Layout>
)

export const Head = () => <SEO title="Blog" />

export default Blog

export const pageQuery = graphql`
  query {
    site {
      siteMetadata {
        title
      }
    },    
    allMarkdownRemark(sort: { frontmatter: { date: DESC } }) {
      nodes {
        excerpt
        fields {
          slug
        }
        frontmatter {
          date(formatString: "MMMM DD, YYYY")
          title
          description
        }
      }
    }
  }
`

