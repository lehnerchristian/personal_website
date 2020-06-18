/**
 * Layout component that queries for data
 * with Gatsby's useStaticQuery component
 *
 * See: https://www.gatsbyjs.org/docs/use-static-query/
 */

import React from 'react';
import PropTypes from 'prop-types';

import style from './landingPageLayout.module.css';

const LandingPageLayout = ({ children }) => {

  return (
    <>
      <div className={style.siteWrapper}>
        <div className={style.layout}>
          <main>{children}</main>
        </div>
        <footer>
          © {new Date().getFullYear()}, Christian Lehner
        </footer>
      </div>
    </>
  );
}

LandingPageLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default LandingPageLayout;
