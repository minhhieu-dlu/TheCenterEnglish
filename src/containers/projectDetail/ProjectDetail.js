import React from "react";
import "./ProjectDetail.scss";
import { Fade } from "react-reveal";
import { bigProjects } from "../../portfolio";

export default function ProjectDetail() {
  return (
    <div className="project-detail-main">
      <div className="project-detail-container">
        <Fade bottom duration={1000} distance="20px">
          <div className="project-detail-header">
            <h1 className="project-detail-title">Projects</h1>
            <p className="project-detail-subtitle">
              My projects make use of a vast variety of latest technology tools
            </p>
          </div>
        </Fade>
        <div className="project-cards-div">
          {bigProjects.projects.map((project, i) => (
            <Fade bottom duration={1000} distance="20px" key={i}>
              <div className="project-card">
                <div className="project-image-div">
                  <img src={project.image} alt={project.title} />
                </div>
                <div className="project-detail">
                  <h2 className="project-title">{project.title}</h2>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech-stack">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    {project.demo && (
                      <a 
                        href={project.demo} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="demo-button"
                      >
                        Live Demo
                      </a>
                    )}
                    {project.github && (
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="github-button"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </div>
  );
}
