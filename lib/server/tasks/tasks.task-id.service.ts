import { prisma } from '@/lib/db';
import { HttpError } from '@/lib/errors';
import { TaskPriority } from '@prisma/client';

export const getTaskById = async (taskId: string, userId: string) => {
  if (!taskId) {
    throw new HttpError(400, 'Bad request, task id is required');
  }

  const task = await prisma.task.findFirst({
    where: {
      userId: userId,
      id: taskId,
    },
  });

  if (!task) {
    throw new HttpError(404, 'The requested data could not be found.');
  }

  return task;
};

export const updateTask = async (
  taskId: string,
  userId: string,
  payload?: {
    title?: string;
    description?: string;
    categoryId?: string;
    priority?: TaskPriority;
    dueDate?: Date;
  }
) => {
  if (!taskId) {
    throw new HttpError(400, 'Bad request, task id is required');
  }

  const task = await getTaskById(taskId, userId);

  if (!task) {
    throw new HttpError(404, 'The requested data could not be found.');
  }

  let updatedTask;

  if (payload) {
    updatedTask = await prisma.task.update({
      where: {
        userId: userId,
        id: taskId,
      },
      data: payload,
    });
  } else {
    const isCompleting = task.completedAt == null;

    updatedTask = await prisma.task.update({
      where: {
        id: taskId,
      },
      data: {
        completedAt: isCompleting ? new Date() : null,
      },
    });
  }

  return updatedTask;
};

export const deleteTaskById = async (taskId: string, userId: string) => {
  if (!taskId) {
    throw new HttpError(400, 'Bad request, task id is required');
  }

  const task = await getTaskById(taskId, userId);

  if (!task) {
    throw new HttpError(404, 'The requested data could not be found.');
  }

  await prisma.task.delete({
    where: {
      userId: userId,
      id: taskId,
    },
  });
};
