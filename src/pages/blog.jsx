import React from "react";
import { Link, graphql } from "gatsby";

import {MainLayout} from "../components/layouts/MainLayout";
import SEO from "../components/seo";
import Header from '../components/header/Header';

export default function Blog ({ data }) {
  const { allMarkdownRemark } = data; // data.markdownRemark holds your post data
  // const { frontmatter, html } = allMarkdownRemark;

  console.log('HTML', allMarkdownRemark);

  const posts = allMarkdownRemark.edges.map((data) => data.node);


  return (
    <>
      <Header siteTitle={data.site.siteMetadata.title} />
      <MainLayout>
        <SEO title="Blog" />
        {posts.map((post) => <div>
          <h1>{post.frontmatter.title}</h1>
          <article dangerouslySetInnerHTML={{__html: post.excerpt}}></article>
          <a href={post.frontmatter.slug}>Go to post...</a>
        </div>)}
        <Link to="/">Go back to the homepage</Link>
      </MainLayout>
    </>
  );
};

export const pageQuery = graphql`
  query BlogQuery {
    allMarkdownRemark(limit: 10) {
      edges {
        node {
          id
          excerpt(format: HTML)
          frontmatter {
            path
            title
            date
          }
        }
      }
    }
    site {
      siteMetadata {
        title
      }
    }
  }
`;
