import { App, Button, Form, Input, Select } from 'antd';
import { type TodoDraft, TodoStatus } from '../model/todo.model';
import { useCreateTodoViewModel } from '../model/useCreateTodoViewModel';
import { todoStatusLabels } from './todo-status';

const statusOptions = Object.values(TodoStatus).map(value => ({
  value,
  label: todoStatusLabels[value],
}));

export const CreateTodoForm = () => {
  const [form] = Form.useForm<TodoDraft>();
  const { notification } = App.useApp();
  const { createTodo, isCreating } = useCreateTodoViewModel({
    onCreated: () => {
      form.resetFields();
      notification.success({ title: 'Задача успешно создана', placement: 'topRight' });
    },
    onCreateError: () => {
      notification.error({ title: 'Не удалось создать задачу', placement: 'topRight' });
    },
  });

  return (
    <Form
      form={form}
      name="createTodo"
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      style={{ maxWidth: 600 }}
      onFinish={createTodo}
      onFinishFailed={() => {
        notification.error({
          title: 'Ошибка заполнения формы',
          placement: 'topRight',
          duration: 5,
        });
      }}
      initialValues={{ status: TodoStatus.active }}
      autoComplete="off"
      disabled={isCreating}
    >
      <Form.Item<TodoDraft>
        label="Название задачи"
        name="title"
        rules={[
          { required: true, whitespace: true, message: 'Введите название' },
          { max: 128, message: 'Максимум 128 символов' },
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item<TodoDraft>
        name="status"
        label="Статус задачи"
        rules={[{ required: true, message: 'Выбери статус' }]}
      >
        <Select placeholder="Выбери статус" options={statusOptions} />
      </Form.Item>

      <Form.Item label={null}>
        <Button type="primary" htmlType="submit" loading={isCreating}>
          Добавить задачу
        </Button>
      </Form.Item>
    </Form>
  );
};
