import React from 'react'

const NewsItem = (props) => {

  
        let {title , description , imageUrl , newsUrl , auther , date, source} = props;
    return (
      <div className='my-3'>
        <div className="card" style={{width: "18rem"}}>
            <div style={{display: 'flex', justifyContent: 'flex-end' , position: 'absolute' , right: 0}}>

          <span className=" badge rounded-pill bg-danger ">
                 {source}
                </span>
              </div>

            <img src={!imageUrl?"https://image.cnbcfm.com/api/v1/image/108189956-1755953412421-gettyimages-2230622501-20250822jhsymposiumimg_1255.jpeg?v=1755953544&w=1920&h=1080":imageUrl} className="card-img-top" alt="..."/>
            <div className="card-body">
            <h5 className="card-title">{title}......
            </h5>
            <p className="card-text">{description}......</p>
            <p className="card-text"><small className="text-body-secondary">By {auther?auther:"Unknown"} on {new Date(date).toGMTString()}</small></p>
            <a rel='noreferrer' href={newsUrl} target='_blank' className="btn btn-sm btn-dark">Read More</a>
  </div>
</div>
      </div>
    )
  }


export default NewsItem
