import React, {Component} from "react";

class Progress extends Component {
  render() {
    const { percentage, title = "Progress Component" } = this.props;

    return (
      <div>
        <h1>{title}</h1>
        <div className="progress">
          <div
            className="progress-bar"
            role="progressbar"
            aria-valuenow={percentage}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-label="progressbar"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
    );
  }
}

export default Progress;
