import React from 'react';
import { graphql } from "gatsby";


import {LandingPageLayout} from '../components/layouts/LandingPageLayout';
import SEO from '../components/seo';
import LandingPage from '../components/landingPage/LandingPage';
import Header from '../components/header/Header';



import './index.css';

const IndexPage = ({data}) => (
  <>
    <Header siteTitle={data.site.siteMetadata.title} />
    <LandingPageLayout>
      <SEO title="Home" />
      <LandingPage />
    </LandingPageLayout>
  </>
);

export const pageQuery = graphql`
  query IndexQuery {
    site {
      siteMetadata {
        title
      }
    }
  }
`;


export default IndexPage;
