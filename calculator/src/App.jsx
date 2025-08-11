import styles from "./App.module.css";
import ButtonsContainor from "./component/ButtonsContainer";
import Display from "./component/Display";
function App() {
  return (
    <div className={styles.calculator}>
      <Display />
      <ButtonsContainor></ButtonsContainor>
    </div>
  );
}

export default App;
