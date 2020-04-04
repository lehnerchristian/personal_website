import React from 'react';

import Layout from '../components/layout';
import SEO from '../components/seo';
import LandingPage from '../components/landingPage/LandingPage';

import './index.css';

const IndexPage = () => (
  <Layout>
    <SEO title="Home" />
    <LandingPage />
  </Layout>
);

export default IndexPage;
