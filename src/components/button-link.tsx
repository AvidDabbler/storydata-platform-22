export const ButtonLink = ({ text, link }: { text: string; link: string }) => {
  return (
    <a
      href={link}
      className="
      btn btn-primary text-base-100  
      max-w-none grid prose-headings:p-0
      ">
      {text}
    </a>
  );
};
