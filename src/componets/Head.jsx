
import { Helmet } from "react-helmet-async";

function Head() {
  return (
    <Helmet>
      <title>Skote Admin</title>

      <link
        rel="stylesheet"
        href="/assets/css/bootstrap.min.css"
      />

      <link
        rel="stylesheet"
        href="/assets/css/icons.min.css"
      />

      <link
        rel="stylesheet"
        href="/assets/css/app.min.css"
      />
    </Helmet>
  );
}

export default Head;
