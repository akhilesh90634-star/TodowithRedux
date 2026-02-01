import { Provider } from "react-redux";
import store from "./components/store/store";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

const App = () => {
  return (
    <Provider store={store}>
      <TodoInput />
      <TodoList />
    </Provider>
  );
};

export default App;