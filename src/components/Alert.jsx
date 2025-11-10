import React, { Component } from "react";
import classNames from "classnames";

class Alert extends Component {
  render() {
    const { text, type, title = "Alert Component" } = this.props;

    const alertClasses = classNames("alert", `alert-${type}`);

    return (
      <div>
        <h1>{title}</h1>
        <div className={alertClasses} role="alert">
          {text}
        </div>
      </div>
    );
  }
}

export default Alert;
