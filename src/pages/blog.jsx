import React from "react";
import { Link, graphql } from "gatsby";

import {MainLayout} from "../components/layouts/MainLayout";
import SEO from "../components/seo";
import Header from '../components/header/Header';

import style from './blog.module.css';

export default function Blog ({ data }) {
  const { allMarkdownRemark } = data; // data.markdownRemark holds your post data
  // const { frontmatter, html } = allMarkdownRemark;

  const posts = allMarkdownRemark.edges.map((data) => data.node);


  return (
    <>
      <Header siteTitle={data.site.siteMetadata.title} />
      <MainLayout>
        <SEO title="Blog" />
        <main>
          {posts.map((post, i) => (
            <div className={style.post} key={`post_${i}`}>
              <h1>
                <a className={style.postHeaderLink} href={post.frontmatter.path}>
                  {post.frontmatter.title}
                </a>
                <div className={style.postMetaData}>
                  <time className={style.publishDate}>{post.frontmatter.date}</time>
                  <ul className={style.tags}>
                    {post.frontmatter.tags.map((tag) => <li className={style.tag}>{tag}</li>)}
                  </ul>
                </div>
              </h1>
              <article dangerouslySetInnerHTML={{__html: post.excerpt}}></article>
              <a className={style.postHeaderLink} href={post.frontmatter.path}>
                Read on...
              </a>
              <hr/>
            </div>
          ))}
        </main>
        <Link to="/">Go back to the homepage</Link>
      </MainLayout>
    </>
  );
};

export const pageQuery = graphql`
  query BlogQuery {
    allMarkdownRemark(
      limit: 10,
      filter: {frontmatter: {isPublished: {eq: true}}, excerpt: {}}
      sort: { order: DESC, fields: frontmatter___date }
    ) {
      edges {
        node {
          id
          excerpt(format: HTML, pruneLength: 200, truncate: true)
          frontmatter {
            path
            title
            date
            tags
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
