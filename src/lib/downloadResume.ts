export const downloadResume = () => {
  const link = document.createElement("a");
  link.href = "/Resume/resume.pdf";
  link.download = "resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
