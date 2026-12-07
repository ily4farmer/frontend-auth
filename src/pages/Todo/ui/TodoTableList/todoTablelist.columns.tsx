import { DeleteFilled } from '@ant-design/icons';
import { Button, type TableProps, Tag, Typography } from 'antd';
import { type Todo, TodoStatus } from '../../model/todo.model';
import { todoStatusLabels } from '../todo-status';

type ColumnsProps = {
  onDelete: (id: Todo['id']) => void;
  deleteDisabled: boolean;
  pendingDeleteId?: Todo['id'];
};

export const getTodoColumns = ({
  onDelete,
  deleteDisabled,
  pendingDeleteId,
}: ColumnsProps): TableProps<Todo>['columns'] => {
  return [
    {
      title: 'Название',
      dataIndex: 'title',
      key: 'title',
      render: text => <Typography.Text>{text}</Typography.Text>,
    },
    {
      title: 'Статус',
      key: 'status',
      dataIndex: 'status',
      render: (_, { status }) => (
        <Tag color={status === TodoStatus.done ? 'success' : 'processing'} variant="filled">
          {todoStatusLabels[status]}
        </Tag>
      ),
    },
    {
      title: 'Действия',
      key: 'action',
      render: (_, record) => (
        <Button
          type="text"
          danger
          loading={record.id === pendingDeleteId}
          disabled={deleteDisabled}
          icon={<DeleteFilled />}
          aria-label={`Удалить задачу ${record.title}`}
          onClick={() => onDelete(record.id)}
        />
      ),
    },
  ];
};
