'use client';

import { useDeleteTask, useUpdateTask } from '@/app/services/tasks';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useBreakpoints } from '@/hooks/useBreakpoints';
import { useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Check, CircleMinus, Trash } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

const TaskActions = ({
  taskId,
  isComplete,
}: {
  taskId: string;
  isComplete: boolean;
}) => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { isLargeScreen } = useBreakpoints();
  const { mutateAsync: updateTask, isPending: updatingTask } = useUpdateTask();
  const { mutateAsync: deleteTask, isPending: deletingTask } = useDeleteTask();

  const onClickPositive = () => {
    updateTask(
      { payload: undefined, taskId: taskId },
      {
        onSuccess: async (data) => {
          toast.success(data.message, {
            duration: 4000,
          });

          await queryClient.refetchQueries({
            queryKey: ['task.get-summary'],
          });
          await queryClient.refetchQueries({
            queryKey: ['task.get-all'],
          });

          router.push('/dashboard');
        },
        onError: (error) => {
          if (axios.isAxiosError(error)) {
            const errorMessage = error.response?.data.error;
            toast.error(errorMessage);
            console.error('Error: ', error);
          }
        },
      }
    );
  };

  const onClickDelete = () => {
    deleteTask(
      { taskId: taskId },
      {
        onSuccess: async (data) => {
          toast.success(data.message, {
            duration: 4000,
          });

          await queryClient.refetchQueries({
            queryKey: ['task.get-summary'],
          });
          await queryClient.refetchQueries({
            queryKey: ['task.get-all'],
          });

          router.push('/dashboard');
        },
        onError: (error) => {
          if (axios.isAxiosError(error)) {
            const errorMessage = error.response?.data.error;
            toast.error(errorMessage);
            console.error('Error: ', error);
          }
        },
      }
    );
  };

  return (
    <>
      <div className='space-x-2'>
        <Dialog>
          <DialogTrigger asChild>
            <Button
              size={isLargeScreen ? 'default' : 'icon-sm'}
              variant={'destructive'}
              disabled={deletingTask || updatingTask}
            >
              <Trash />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete Task</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete this task? This action cannot be
                undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild disabled={deletingTask}>
                <Button variant='outline'>Cancel</Button>
              </DialogClose>
              <Button
                type='submit'
                onClick={onClickDelete}
                disabled={deletingTask}
              >
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Button
              size={isLargeScreen ? 'default' : 'icon-sm'}
              disabled={deletingTask || updatingTask}
            >
              {isComplete ? <CircleMinus /> : <Check />}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                Mark Task as {isComplete ? 'Incomplete' : 'Complete'}?
              </DialogTitle>
              <DialogDescription>
                Are you sure you want to mark this task as{' '}
                {isComplete ? 'Incomplete' : 'Complete'}?
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild disabled={updatingTask}>
                <Button variant='outline'>Cancel</Button>
              </DialogClose>
              <Button
                type='submit'
                onClick={onClickPositive}
                disabled={updatingTask}
              >
                Yes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
};

export default TaskActions;
