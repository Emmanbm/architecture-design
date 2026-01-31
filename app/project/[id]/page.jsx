import Project from "./Project";

const ProjectPage = async ({ params }) => {
  const { id } = await params;
  return <Project projectId={id} />;
};

export default ProjectPage;
