import React from 'react'
import MainBanner from '../../components/mainBanner.jsx'
import MainProducts from '../../components/mainProducts.jsx'
import MainBlog from '../../components/mainBlog.jsx'
import MainComments from '../../components/mainComments.jsx'
import MainAbout from '../../components/mainAbout.jsx'
export default function Home() {

  return (
    <div>
      <MainBanner />
      <MainProducts />
      <MainBlog />
      <MainComments />
      <MainAbout />
    </div>
  );
}
