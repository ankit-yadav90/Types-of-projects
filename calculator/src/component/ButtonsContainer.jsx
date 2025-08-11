import styles from "./ButtonsContainer.module.css";

const ButtonsContainor = () => {
  const buttonsName = [
    "c",
    "0",
    "=",
    "/",
    "*",
    "-",
    "+",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
  ];
  return (
    <div className={styles.buttonsContainor}>
      {buttonsName.map((name) => (
        <button key={name} className={styles.buttons}>
          {name}
        </button>
      ))}
      <button className={styles.buttons}>c</button>
    </div>
  );
};

export default ButtonsContainor;
