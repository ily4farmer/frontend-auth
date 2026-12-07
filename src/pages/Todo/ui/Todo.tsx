import { Flex } from 'antd';
import { CreateTodoForm } from './CreateTodoForm';
import { TodoTableList } from './TodoTableList/TodoTableList';

export const TodoPage = () => (
  <Flex vertical justify="center" gap="medium" align="center">
    <CreateTodoForm />
    <TodoTableList />
  </Flex>
);
