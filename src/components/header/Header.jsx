import { Link } from "gatsby";
import PropTypes from "prop-types";
import React from "react";
import Logo from '../../assets/images/logo.inline.svg';

import style from './header.module.css';

const Header = ({ siteTitle }) => (
  <header>
    <div>
      <h1>
        <Link className={style.home} to="/" >
          <Logo className={style.logo} />
          <span className={style.name}>{siteTitle}</span>
        </Link>
      </h1>
      <nav className={style.headerNav}>
        {/* <Link to="/blog/" className={style.headerLink}>Blog</Link> */}
      </nav>
    </div>
  </header>
)

Header.propTypes = {
  siteTitle: PropTypes.string,
};

Header.defaultProps = {
  siteTitle: ``,
};

export default Header;
