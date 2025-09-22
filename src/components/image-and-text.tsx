import { clsx } from 'clsx';

const ImageAndText = ({ text, image }: { text: string; image: string }) => {
  return (
    <div
      className={clsx(
        'flex w-full flex-col justify-center items-center px-auto',
      )}>
      <img
        className="w-3/4 p-0 m-0 my-auto"
        style={{ margin: 0 }}
        src={image}
        alt={image}
      />
      <p
        className="prose-sm text-center p-0 m-0 w-3/4 italic"
        style={{ margin: 0, marginTop: '20px' }}>
        {text}
      </p>
    </div>
  );
};

export default ImageAndText;
