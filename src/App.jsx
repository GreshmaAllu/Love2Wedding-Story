import React from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import StoryIntro from './components/StoryIntro';
import StoryScene from './components/StoryScene';
import FutureWishes from './components/FutureWishes';
import Footer from './components/Footer';
import Scene1 from './assets/images/Sceen1.png';
import Scene2 from './assets/images/Sceen2.png';
import Scene3 from './assets/images/Sceen3.png';
import Scene4 from './assets/images/Sceen4.png';
import Scene5 from './assets/images/Sceen5.png';
import Scene6 from './assets/images/Sceen6.png';
import Scene7 from './assets/images/Sceen7.png';

function App() {
  const storyScenes = [
    {
      title: "Introducing The Characters",
      description: "Every story begins with two different hearts… Karthick — A person who believed love was beautiful… But marriage? Not for him. He dreamed of staying single forever. Chitra — A heart that believed in soulmates. She never believed in arranged marriage. She believed love should find her… naturally.",
      imageSrc: Scene1,
      sceneNumber: 1,
      moodColor: "#91A78E", // Secret Garden
      textColor: "#163020" // Deep Forest Green
    },
    {
      title: "Chitra Finds Her Soulmate",
      description: "One day… her heart knew. She had found the person she was waiting for. With courage and love, she told her family about him. And she stood strong on one promise — “I will marry only him.”",
      imageSrc: Scene2,
      sceneNumber: 2,
      isReversed: true,
      moodColor: "#F8B9AE", // Ruffles
      textColor: "#5D2E36" // Deep Burgundy
    },
    {
      title: "Families Connect",
      description: "While he was living his normal life… Behind the scenes, Two families started a conversation. A story was slowly moving towards destiny… And Karthick had no idea yet.",
      imageSrc: Scene3,
      sceneNumber: 3,
      moodColor: "#F48266", // Kissable
      textColor: "#3E1F16" // Dark Brown
    },
    {
      title: "Karthick’s Resistance",
      description: "One weekend… His parents spoke about marriage. He refused. He wasn’t ready. Words turned into arguments… But sometimes… parents see what we cannot. Finally, he agreed — “I will just talk to her.”",
      imageSrc: Scene4,
      sceneNumber: 4,
      isReversed: true,
      moodColor: "#BF4B8D", // Smitten
      textColor: "#FFFFFF" // White
    },
    {
      title: "The First Meeting",
      description: "And then… That moment arrived. When Karthick saw Chitra — Something changed. The man who never believed in marriage… Fell in love in a single moment.",
      imageSrc: Scene5,
      sceneNumber: 5,
      moodColor: "#DB7F9D", // Primrose
      textColor: "#5D2E36" // Deep Burgundy
    },
    {
      title: "Love Realization",
      description: "When Chitra shared her feelings… He realized — Someone had been silently loving him… For longer than he knew. And he fell… even deeper.",
      imageSrc: Scene6,
      sceneNumber: 6,
      isReversed: true,
      moodColor: "#91A78E", // Secret Garden (Repeat)
      textColor: "#163020" // Deep Forest Green
    },
    {
      title: "The Beginning of Forever",
      description: "And finally… Two hearts agreed to walk one path. Not forced. Not planned. But destined. And today… Their forever begins.",
      imageSrc: Scene7,
      sceneNumber: 7,
      moodColor: "#F8B9AE", // Ruffles (Repeat)
      textColor: "#5D2E36" // Deep Burgundy
    }
  ];

  return (
    <Layout>
      <div className="relative z-10">
        <Hero />
        <StoryIntro />

        <div id="story-start" className="w-full">
          {storyScenes.map((scene, index) => (
            <StoryScene
              key={index}
              {...scene}
              isReversed={index % 2 !== 0}
            />
          ))}
        </div>


        <FutureWishes />
        <Footer />
      </div>
    </Layout>
  );
}

export default App;
