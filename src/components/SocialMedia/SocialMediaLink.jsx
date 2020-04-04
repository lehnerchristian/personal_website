import React from "react";

const SocialMediaLink = (props) => {
  return <a href={props.url} target="_blank">
    {props.children}
  </a>;
}

export default SocialMediaLink;