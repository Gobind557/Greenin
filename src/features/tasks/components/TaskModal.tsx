import { useMemo, useState, type FormEvent } from "react";

import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { closeTaskModal } from "../../../app/uiSlice";
import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { Modal } from "../../../components/ui/Modal";
import { toApiError } from "../../../lib/api";
import type { TaskFormValues } from "../../../lib/types";
import { useCreateTaskMutation, useUpdateTaskMutation } from "../taskApi";

const initialForm: TaskFormValues = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
  assignee: "",
  dueDate: "",
};

function validate(values: TaskFormValues) {
  const fields: Record<string, string> = {};
  if (!values.title.trim()) fields.title = "Title is required";
  if (!values.assignee.trim()) fields.assignee = "Assignee is required";
  if (!values.dueDate) fields.dueDate = "Due date is required";
  return fields;
}

export function TaskModal() {
  const dispatch = useAppDispatch();
  const { isOpen, projectId, task } = useAppSelector(
    (state) => state.ui.taskModal,
  );

  const formValues = useMemo<TaskFormValues>(
    () => ({
      title: task?.title ?? initialForm.title,
      description: task?.description ?? initialForm.description,
      status: task?.status ?? initialForm.status,
      priority: task?.priority ?? initialForm.priority,
      assignee: task?.assignee ?? initialForm.assignee,
      dueDate: task?.dueDate?.slice(0, 10) ?? initialForm.dueDate,
    }),
    [task],
  );

  const modalKey = `${projectId ?? "new"}-${task?.id ?? "create"}-${isOpen ? "open" : "closed"}`;

  return (
    <Modal
      open={isOpen}
      title={task ? "Edit task" : "Create task"}
      onClose={() => dispatch(closeTaskModal())}
    >
      {projectId ? (
        <TaskModalForm
          key={modalKey}
          projectId={projectId}
          taskId={task?.id}
          initialValues={formValues}
        />
      ) : null}
    </Modal>
  );
}

interface TaskModalFormProps {
  projectId: string;
  taskId?: string;
  initialValues: TaskFormValues;
}

function TaskModalForm({
  projectId,
  taskId,
  initialValues,
}: TaskModalFormProps) {
  const dispatch = useAppDispatch();
  const [createTask, createState] = useCreateTaskMutation();
  const [updateTask, updateState] = useUpdateTaskMutation();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [draft, setDraft] = useState<TaskFormValues>(initialValues);

  const isEditing = Boolean(taskId);
  const isSubmitting = createState.isLoading || updateState.isLoading;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(draft);
    setErrors(nextErrors);
    setFormError("");

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    try {
      if (isEditing && taskId) {
        await updateTask({ id: taskId, projectId, body: draft }).unwrap();
      } else {
        await createTask({ projectId, body: draft }).unwrap();
      }
      dispatch(closeTaskModal());
    } catch (error) {
      const apiError = toApiError(error);
      setErrors(apiError.fields ?? {});
      setFormError(apiError.error);
    }
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <Input
          label="Title"
          name="title"
          value={draft.title}
          onChange={(event) =>
            setDraft({ ...draft, title: event.target.value })
          }
          error={errors.title}
        />
        <Input
          label="Assignee"
          name="assignee"
          value={draft.assignee}
          onChange={(event) =>
            setDraft({ ...draft, assignee: event.target.value })
          }
          error={errors.assignee}
        />
      </div>
      <label className="flex flex-col gap-2 text-sm font-medium text-[var(--color-text)]">
        <span className="text-sm font-semibold">Description</span>
        <textarea
          className="min-h-28 rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm shadow-sm outline-none transition hover:border-[var(--color-primary-soft)] focus:border-[var(--color-primary-mid)] focus:ring-2 focus:ring-[var(--color-primary-soft)]/35"
          value={draft.description}
          onChange={(event) =>
            setDraft({ ...draft, description: event.target.value })
          }
        />
      </label>
      <div className="grid gap-4 md:grid-cols-3">
        <label className="flex flex-col gap-2 text-sm font-medium text-[var(--color-text)]">
          <span className="text-sm font-semibold">Status</span>
          <div className="select-wrapper">
            <select
              className="min-h-12 w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 text-sm text-[var(--color-text)] shadow-sm outline-none transition hover:border-[var(--color-primary-soft)] focus:border-[var(--color-primary-mid)] focus:ring-2 focus:ring-[var(--color-primary-soft)]/35"
              value={draft.status}
              onChange={(event) =>
                setDraft({
                  ...draft,
                  status: event.target.value as TaskFormValues["status"],
                })
              }
            >
              <option value="todo">To do</option>
              <option value="in_progress">In progress</option>
              <option value="done">Done</option>
            </select>
          </div>
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-[var(--color-text)]">
          <span className="text-sm font-semibold">Priority</span>
          <div className="select-wrapper">
            <select
              className="min-h-12 w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 text-sm text-[var(--color-text)] shadow-sm outline-none transition hover:border-[var(--color-primary-soft)] focus:border-[var(--color-primary-mid)] focus:ring-2 focus:ring-[var(--color-primary-soft)]/35"
              value={draft.priority}
              onChange={(event) =>
                setDraft({
                  ...draft,
                  priority: event.target.value as TaskFormValues["priority"],
                })
              }
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </label>
        <Input
          type="date"
          label="Due date"
          name="dueDate"
          value={draft.dueDate}
          onChange={(event) =>
            setDraft({ ...draft, dueDate: event.target.value })
          }
          error={errors.dueDate}
        />
      </div>
      {formError ? (
        <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {formError}
        </p>
      ) : null}
      <div className="flex justify-end gap-3">
        <Button
          type="button"
          variant="tertiary"
          onClick={() => dispatch(closeTaskModal())}
        >
          Cancel
        </Button>
        <Button type="submit" loading={isSubmitting}>
          {isEditing ? "Save changes" : "Create task"}
        </Button>
      </div>
    </form>
  );
}
