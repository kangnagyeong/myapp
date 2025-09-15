// import Header from "./comp/Header";
// import ProfileCard from "./comp/ProfileCard";
// import Counter from "./comp/Counter";
// import LikeToggle from "./comp/LikeToggle";
// import Footer from "./comp/Footer";

// export default function App() {
//  return (
//     <div className="container">
//       <Header />
//       <ProfileCard 
//         name="홍길동"
//         major="인공지능"
//         interests={["ML","Web","Music"]}
//       />
//       <Counter />
//       <LikeToggle />
//     </div>
//   );
//  }

import React from "react";
import IntroCard from "./comp/IntroCard";

function App() {
  return (
    <div>
      <IntroCard name="강나경" studentId="2022105050" major="인공지능학과" />
    </div>
  );
}

export default App;
