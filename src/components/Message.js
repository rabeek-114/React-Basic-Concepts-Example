import React, {Component} from 'react';

class Message extends Component {
    constructor() {
        super();
        this.state = {
            message: 'Welcome to React State Concept By Using Class Component'
        }
    }

    changeSubcribe() {
        this.setState({
            message: 'Thank you'
        })
    }

    render() {
        return (
            <div>
                <h1>{this.state.message}</h1>
                <button onClick={() => this.changeSubcribe()}>Please Subcribe</button>
            </div>
        )
    }
}

export default Message;