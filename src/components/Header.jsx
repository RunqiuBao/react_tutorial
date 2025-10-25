import headerImg from '../assets/react-core-concepts.png';

const descriptions = ['Fundamental', 'crucial', 'Core'];

function genRandInt(max) {
  return Math.floor(Math.random() * (max + 1));
}


export default function Header() {
  return (
    <header>
      <img src={headerImg} alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>
        {descriptions[genRandInt(2)]} React concepts you will need for almost any app you are
        going to build!
      </p>
    </header>
  );
}
