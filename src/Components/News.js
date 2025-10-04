import React , {useEffect , useState}from "react";
import NewsItem from "./NewsItem";
 import Spinner from "./Spinner";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";

const News = (props) => {

      const [articles, setArticles] = useState([]);
      const [loading, setLoading] = useState(true);
      const [page, setPage] = useState(1);
      const [totalResults, setTotalResults] = useState(0);
      //document.title = `NewsMonkey - ${
    //   props.category.charAt(0).toUpperCase() + props.category.slice(1)
    // }`;

  

  const  updateNews = async() => {
   props.setProgress(10);
    let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`
  
    let data = await fetch(url);
    props.setProgress(30);
    let parsedData = await data.json();
    props.setProgress(70);
    setArticles(parsedData.articles);
    setLoading(false);
    setTotalResults(parsedData.totalResults);
    
    props.setProgress(100);
  }

  useEffect(()=>{
     updateNews();
  },[])

  

  // handleNextClick = async () => {
  //   setState({
  //     page: page + 1,
  //   });
  //   updateNews();
  // };

  // handlePreviousClick = async () => {
  //   setState({
  //     page: page - 1,
  //   });
  //   updateNews();
  // };

  const fetchMoreData = async() => {
     
       let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page+1}&pageSize=${props.pageSize}`
           setPage(page + 1);
       let data = await fetch(url);
    let parsedData = await data.json();
    setArticles(articles.concat(parsedData.articles));
    setLoading(false);
    setTotalResults(parsedData.totalResults);
    
  };

  
    return (
      <div className="container my-3">
        <h1 className="text-center text-decoration-underline mb-3 mt-6" style={{marginTop: '50px'}}>
          NewsMonkey - Top HeadLines On 
          {props.category.charAt(0).toUpperCase() +
            props.category.slice(1)}
        </h1>
        {/* {console.log("Articles state:", articles)}; */}

       {loading && <Spinner/>}

        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length !== totalResults}
          loader=  {loading && <Spinner/>} 
        >
          <div className="container">
          <div className="row">
            {articles.map((element) => {
              //!loading &&
              return (
                <div className="col-md-4" key={element.url}>
                  <NewsItem
                    title={element.title ? element.title.slice(0, 71) : ""}
                    description={
                      element.description
                        ? element.description.slice(0, 88)
                        : ""
                    }
                    imageUrl={element.urlToImage}
                    newsUrl={element.url}
                    auther={element.auther}
                    date={element.publishedAt}
                    source={element.source.name}
                  />
                </div>
                
              );
            })}
          </div>
          </div>
        </InfiniteScroll>
        
      </div>
    );
  }


News.defaultProps = {
    country: "in",
    pageSize: 8,
    category: "General",
  };
News.propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
  };

export default News;
