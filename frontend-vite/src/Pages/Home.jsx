import React, { useRef } from 'react';
// import ServicesBlock from '../Components/ServicesBlock';
import AllServices from '../Components/AllServices';
import OurTeam from '../Components/OurTeam';
import RecentProject from '../Components/RecentProject';
// import Clients from '../Components/Clients';
import Plans from '../Components/Plans';
import BestSolution from '../Components/BestSolution';
import LandingPage from '../Components/LandingPage';
import PromoLabel from '../Components/PromoLabel';
import svg from '../Components/svg';
const Home = ({ parentRef }) => {
  const reviewRef = useRef(null);
  const scrollToReviews = () => {
    reviewRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className=" " > {/* Adjusted padding and margin-top */}
      {/* <div className=' sm:w-9/12 md:w-8/12 lg:w-10/12 xl:w-10/12 mx-auto'> */}
      <div className='mx-auto'>
        <LandingPage scrollToReviews={scrollToReviews} className="mt-0" />
        <svg  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#111827" fillOpacity="1" d="M0,160L1440,288L1440,0L0,0Z"></path></svg>
        {/* <ServicesBlock /> */}

        <BestSolution />

        <AllServices />

        <OurTeam />

        <RecentProject />

        <PromoLabel/> 

        <Plans />

        <svg/>
      </div>
      
    </div>
  );
};
export default Home;
