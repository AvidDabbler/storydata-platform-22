import { ButtonLink } from './button-link';

export type CalloutProps = {
  text: string | React.ReactNode; // Accept both string and JSX
  quote?: string;
  image?: string;
  ctaText?: string;
  ctaLink?: string;
};

const Callout = ({ text, quote, ctaText, ctaLink, image }: CalloutProps) => {
  return (
    <div
      className={
        'card card-border border-2 border-accent border-dashed shadow-none bg-neutral w-full flex flex-col justify-center mx-auto lg:max-w-2xl'
      }>
      <div className="card-body items-center w-full gap-6 flex">
        {image && (
          <img
            className="justify-center mx-auto w-full max-w-lg"
            src={image}
            alt="Album"
            style={{ margin: 0 }}
          />
        )}
        <p className="italic prose-lg" style={{ margin: 0 }}>
          {text}
        </p>
        {quote && (
          <p className="italic flex prose-lg" style={{ margin: 0 }}>
            - {quote}
          </p>
        )}
        {ctaLink && ctaText && (
          <div className="card-actions justify-end">
            <ButtonLink link={ctaLink} text={ctaText} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Callout;
