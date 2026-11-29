export function SubnetDiagram() {
  return (
    <figure className="subnet-figure">
      <div className="subnet-grid" aria-hidden="true">
        <div className="subnet-device">
          Laptop
          <br />
          <strong>192.168.10.34</strong>
        </div>
        <div className="subnet-connection">same /24 network</div>
        <div className="subnet-device">
          Printer
          <br />
          <strong>192.168.10.50</strong>
        </div>
        <div className="subnet-gateway">
          Gateway
          <br />
          <strong>192.168.10.1</strong>
          <br />
          to other networks
        </div>
      </div>
      <figcaption>
        The laptop and printer are in the 192.168.10.0/24 network, so they can
        communicate locally. Traffic for another network goes to the gateway at
        192.168.10.1.
      </figcaption>
    </figure>
  );
}
