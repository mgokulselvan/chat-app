export default function chatBubble(props){

    if(props.sending===true){

        return(
        <div className="chat chat-end">
          <div className="chat-bubble">
            Im sending  
          </div>
        </div>
        );
    }else{
        return(
            <div className="chat chat-start">
              <div className="chat-bubble">
            Im receiving
              </div>
            </div>
        )
    }
}
