import {
  TypographyH3,
  TypographyMuted,
  TypographyP,
} from '@/components/ui/typography';
import { getTaskById } from '@/lib/server/tasks/tasks.task-id.service';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import dynamic from 'next/dynamic';
import dayjs from 'dayjs';
import { Badge } from '@/components/ui/badge';

const TaskActions = dynamic(() => import('@/components/TaskActions'));
const TaskForm = dynamic(() => import('@/components/TaskForm'));

const TaskDetail = async ({
  params,
}: {
  params: Promise<{ taskId: string }>;
}) => {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/sign-in');
  }

  const taskId = (await params).taskId;
  const task = await getTaskById(taskId, user.id);

  return (
    <section className='flex flex-col gap-4 my-6 shadow-sm rounded-lg p-4'>
      <div className='flex justify-between'>
        <div className='w-full'>
          <div className='flex justify-between w-full'>
            <TypographyH3>Task Overview</TypographyH3>

            <TaskActions taskId={taskId} isComplete={!!task.completedAt} />
          </div>

          <TypographyP className='mt-4 md:mt-0'>
            Review the information below to see full details related to this
            task.
          </TypographyP>

          <TypographyMuted className='mt-4'>
            Overdue at{' '}
            <span className='font-bold'>
              {dayjs(task.dueDate).format('DD MMMM YYYY, HH:mm')}
            </span>
          </TypographyMuted>

          <TypographyMuted className='mt-1'>
            Completed at{' '}
            {!!task.completedAt ? (
              <>
                <span className='font-bold'>
                  {dayjs(task.completedAt).format('DD MMMM YYYY, HH:mm')}
                </span>
                {dayjs(task.completedAt).isAfter(dayjs(task.dueDate)) ? (
                  <Badge className='ml-2' variant={'destructive'}>
                    Overdue
                  </Badge>
                ) : null}
              </>
            ) : (
              '-'
            )}
          </TypographyMuted>

          {/* {!!task.completedAt ? (
            <TypographyMuted>
              Completed at{' '}
              <span className='font-bold'>
                {dayjs(task.completedAt).format('DD MMMM YYYY, HH:mm')}
              </span>
              {dayjs(task.completedAt).isAfter(dayjs(task.dueDate)) ? (
                <Badge variant={'destructive'}>Overdue</Badge>
              ) : null}
            </TypographyMuted>
          ) : (
            <TypographyMuted>
              Overdue at {dayjs(task.dueDate).format('DD MMMM YYYY, HH:mm')}
            </TypographyMuted>
          )} */}
        </div>
      </div>
      <TaskForm initialData={task} />
    </section>
  );
};

export default TaskDetail;
