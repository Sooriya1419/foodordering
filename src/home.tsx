import { memo } from "react";

function Home(params:any){
    console.log("Hello")
    return(
        <div>
            <p>{params.count}</p>
        </div>
    );
}
export default memo (Home);
// export default Home;