
// import { Bookmark } from 'lucide-react'

// const Card = (props) => {
//   return (
//     <div className="card">
//       <div>
//         <div className="top">
//           <img src={props.brandLogo} alt={props.company} />
//           <button>Save <Bookmark size={10} /> </button>
//         </div>
//         <div className="center">
//           <h3>{props.company} <span>{props.datePosted}</span></h3>
//           <h2>{props.post}</h2>
//           <div className='tag'>
//             <h4>{props.tag1}</h4>
//             <h4>{props.tag2}</h4>
//           </div>
//         </div>
//       </div>
//       <div className="bottom">
//         <div>
//           <h3>{props.pay}</h3>
//           <p>{props.location}</p>  {/* Fixed: Using props.location */}
//         </div>
//         <button>Apply Now</button>
//       </div>
//     </div>
//   )
// }

// export default Card






import { Bookmark } from 'lucide-react'

const Card = (props) => {
  return (
    <div className="job-card">
      <div className="job-card-header">
        <div className="company-logo-wrapper">
          <img src={props.brandLogo} alt={props.company} className="company-logo" />
          <button className="save-btn">
            Save <Bookmark size={10} />
          </button>
        </div>
        <div className="job-details">
          <h3 className="company-name">
            {props.company} <span className="post-date">{props.datePosted}</span>
          </h3>
          <h2 className="job-title">{props.post}</h2>
          <div className="job-tags">
            <span className="tag">{props.tag1}</span>
            <span className="tag">{props.tag2}</span>
          </div>
        </div>
      </div>
      <div className="job-card-footer">
        <div className="salary-location">
          <h3 className="salary">{props.pay}</h3>
          <p className="location">{props.location}</p>
        </div>
        <button className="apply-btn">Apply Now</button>
      </div>
    </div>
  )
}

export default Card