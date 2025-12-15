import { Spinner } from '@/components/ui/spinner';

const Loading = () => {
  return (
    <div className='w-screen h-screen absolute top-0 left-0 flex justify-center items-center'>
      <Spinner className='w-12 h-12' />
    </div>
  );
};

export default Loading;
