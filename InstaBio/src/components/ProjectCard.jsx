/*
Copilot suggestion:
Create a reusable ProjectCard component that accepts title, description, projectUrl, and optional imageUrl props.
Render the project title, a short description, and a call-to-action link so it can be reused for portfolio project showcases.
*/

function ProjectCard({ title, description, projectUrl }) {
  return (
    <article className="project-card">
      <div>
        <p className="project-label">Featured Project</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <a href={projectUrl} target="_blank" rel="noreferrer">
        View Project
      </a>
    </article>
  );
}

export default ProjectCard;
