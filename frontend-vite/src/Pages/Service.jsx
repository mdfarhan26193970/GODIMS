import RecentProject from '../Components/RecentProject';
import AllServices from '../Components/AllServices';
import ServicesSection from '../Components/ServicesSection';
import WhyChooseUsComponent from '../Components/WhyChooseUs';
const Service = () => {
  return (
    <div>
      <ServicesSection  />
      <AllServices/>
      <WhyChooseUsComponent/>
      <RecentProject/>
    </div>
  );
};
export default Service;