import Card from './components/Card'

const App = () => {
  
const jobOpenings = [
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPoASiUIxF1L7ALhPIkxmONcPIFmwkG4Jeu98I67u8bA&s=10",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Software Engineer I",
    tag1: "Full-Time",
    tag2: "Junior Level",
    pay: "$52/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR219NyRGtXLVUBJC_dNea7ZjYjhB-WxZfIo_khbnNCxA&s=10",
    companyName: "Microsoft",
    datePosted: "1 week ago",
    post: "Frontend Developer",
    tag1: "Full-Time",
    tag2: "Junior Level",
    pay: "$48/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi6U-KSnY_r4hsTsVxDuaaM1suHkBJRHcyaf65xF5PJQ&s=10",
    companyName: "Amazon",
    datePosted: "2 weeks ago",
    post: "SDE I",
    tag1: "Full-Time",
    tag2: "Entry Level",
    pay: "$50/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdzsswQ3sUvEOkUla0zzkqRXNELkmf7TJYeynUXE_hCg&s=10",
    companyName: "Meta",
    datePosted: "4 days ago",
    post: "React Developer",
    tag1: "Full-Time",
    tag2: "Junior Level",
    pay: "$58/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPPd6pKSGfqhrwmLLsOBldVxbIe11zF38ZpM6Zlyvl3w&s=10",
    companyName: "Apple",
    datePosted: "10 days ago",
    post: "iOS Software Engineer",
    tag1: "Full-Time",
    tag2: "Mid Level",
    pay: "$65/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoMznz1zJ3fNTFggg26u-HrG1L7P1uQHJ4uqv7cishUA&s=10",
    companyName: "Netflix",
    datePosted: "3 weeks ago",
    post: "Backend Engineer",
    tag1: "Full-Time",
    tag2: "Mid Level",
    pay: "$72/hr",
    location: "Remote, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtH_HAfShiIy_---9-GFR4MQwsLS4kqu-zVkAa6-kbzg&s=10",
    companyName: "NVIDIA",
    datePosted: "6 days ago",
    post: "AI/ML Engineer",
    tag1: "Full-Time",
    tag2: "Junior Level",
    pay: "$68/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQDi3Lj499WiCiAn7PgmlLTrHt1NrKFX7fkfe8h5Vrsw&s=10",
    companyName: "OpenAI",
    datePosted: "2 days ago",
    post: "AI Product Engineer",
    tag1: "Full-Time",
    tag2: "Mid Level",
    pay: "$85/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKQDEi6ipeqNJdUBAl8caVu_fth93WFA5I5W8uBFwSwg&s=10",
    companyName: "Tesla",
    datePosted: "8 days ago",
    post: "Embedded Software Engineer",
    tag1: "Full-Time",
    tag2: "Junior Level",
    pay: "$60/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJU9e92pgE0sIsP-SROeMdHYGPwpeiiJIFCRVKcmPfaw&s=10",
    companyName: "Uber",
    datePosted: "5 weeks ago",
    post: "Full Stack Developer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$78/hr",
    location: "Hyderabad, India"
  }
];
  return (
    <div className='parent'>
      {jobOpenings.map(function(elem, idx){
          return <div key={idx}>
            <Card compa = {elem.companyName} post={elem.post} cost={elem.pay} logo={elem.brandLogo} time={elem.datePosted} type={elem.tag1} level={elem.tag2} place={elem.location}/>
           </div>
      })}
    </div>
  )
}

export default App
