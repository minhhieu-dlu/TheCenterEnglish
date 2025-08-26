import React from "react";
import "./BlogDetail.scss";
import { Fade } from "react-reveal";
import { blogSection } from "../../portfolio";

export default function BlogDetail() {
  return (
    <div className="blog-detail-main">
      <div className="blog-detail-container">
        <Fade bottom duration={1000} distance="20px">
          <div className="blog-detail-header">
            <h1 className="blog-detail-title">{blogSection.title}</h1>
            <p className="blog-detail-subtitle">{blogSection.subtitle}</p>
          </div>
        </Fade>
        <div className="blog-content">
          {blogSection.blogs.map((blog, i) => (
            <Fade bottom duration={1000} distance="20px" key={i}>
              <div className="blog-post">
                <div className="blog-image-div">
                  <img src={blog.image} alt={blog.title} />
                </div>
                <div className="blog-text-div">
                  <h2 className="blog-title">{blog.title}</h2>
                  <p className="blog-description">{blog.description}</p>
                  <div className="blog-date">{blog.date}</div>
                  <a href={blog.url} target="_blank" rel="noopener noreferrer">
                    Read More
                  </a>
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </div>
  );
}
