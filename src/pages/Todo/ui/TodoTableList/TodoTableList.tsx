import { Alert, App, Button, Table } from 'antd';
import type { Todo } from '../../model/todo.model';
import { useTodoListViewModel } from '../../model/useTodoListViewModel';
import { getTodoColumns } from './todoTablelist.columns';

export const TodoTableList = () => {
  const { notification } = App.useApp();
  const { list, isError, isFetching, changePage, retry, deleteTodo } = useTodoListViewModel({
    onDeleted: () => {
      notification.success({ title: 'Задача успешно удалена', placement: 'topRight' });
    },
    onDeleteError: () => {
      notification.error({ title: 'Не удалось удалить задачу', placement: 'topRight' });
    },
  });

  return (
    <>
      {isError && (
        <Alert
          type="error"
          title="Не удалось загрузить задачи"
          showIcon
          action={
            <Button size="small" loading={isFetching} onClick={retry}>
              Повторить
            </Button>
          }
        />
      )}
      {list && (
        <Table<Todo>
          columns={getTodoColumns({
            onDelete: deleteTodo,
            deleteDisabled: list.deleteDisabled,
            pendingDeleteId: list.pendingDeleteId,
          })}
          dataSource={list.items}
          rowKey="id"
          loading={list.loading}
          pagination={{
            current: list.page,
            pageSize: list.pageSize,
            total: list.total,
            onChange: changePage,
            showSizeChanger: false,
          }}
          locale={{ emptyText: list.loading ? null : 'Задач пока нет' }}
        />
      )}
    </>
  );
};
