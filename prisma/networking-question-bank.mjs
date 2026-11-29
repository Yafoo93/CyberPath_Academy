// Original CyberPath questions. Bump a question's version instead of editing a used version.
export const networkingQuestionBank = [
  {
    key: "ipv4-prefix-meaning",
    objective: "IPv4 addressing",
    prompt: "What does /24 tell you about an IPv4 address?",
    options: [
      "The first 24 bits identify the network",
      "The address can reach 24 devices",
      "The last 24 bits identify the network",
      "The gateway must end in .24",
    ],
    correctIndex: 0,
    explanation:
      "A /24 prefix reserves the first 24 of 32 bits for the network; eight bits remain for the host part.",
  },
  {
    key: "ipv4-network-address",
    objective: "IPv4 addressing",
    prompt: "What is the network address of 192.168.10.34/24?",
    options: ["192.168.10.34", "192.168.10.0", "192.168.10.255", "192.168.0.0"],
    correctIndex: 1,
    explanation:
      "A /24 uses the first three octets for the network. Set the final host octet to zero: 192.168.10.0.",
  },
  {
    key: "ipv4-subnet-26",
    objective: "IPv4 subnetting",
    prompt: "Which network contains 192.168.10.70/26?",
    options: [
      "192.168.10.0/26",
      "192.168.10.64/26",
      "192.168.10.70/26",
      "192.168.10.128/26",
    ],
    correctIndex: 1,
    explanation:
      "A /26 block has 64 addresses. The last octet 70 lies in the 64–127 block, whose network address is .64.",
  },
  {
    key: "osi-routing-layer",
    objective: "Network models",
    prompt:
      "Which TCP/IP layer handles IP addressing and routing between networks?",
    options: ["Application", "Transport", "Internet", "Link"],
    correctIndex: 2,
    explanation:
      "The internet layer uses IP addresses and routing. The link layer handles the current local connection.",
  },
  {
    key: "osi-ping-limit",
    objective: "Network troubleshooting",
    prompt: "A ping to a server succeeds. What can you safely conclude?",
    options: [
      "The website's login works",
      "Some IP-level reachability exists, if the reply is genuine",
      "HTTPS port 443 is open",
      "DNS is correctly configured",
    ],
    correctIndex: 1,
    explanation:
      "A ping reply is evidence of some network reachability. It does not verify TCP, TLS, DNS, or the web application.",
  },
  {
    key: "osi-encapsulation",
    objective: "Network models",
    prompt:
      "Which order best represents a TCP web request moving down the layers?",
    options: [
      "Ethernet frame → IP packet → TCP segment → HTTP message",
      "HTTP message → TCP segment → IP packet → local frame",
      "IP packet → HTTP message → local frame → TCP segment",
      "TCP segment → HTTP message → IP packet → local frame",
    ],
    correctIndex: 1,
    explanation:
      "The application message is carried by TCP, then IP, then a frame on the local link.",
  },
  {
    key: "switch-learns",
    objective: "Switching",
    prompt: "What does a basic Ethernet switch learn from a received frame?",
    options: [
      "The source MAC address and incoming port",
      "The destination website password",
      "Every router's complete path",
      "The source IP's DNS name",
    ],
    correctIndex: 0,
    explanation:
      "A switch associates observed source MAC addresses with ports to help forward later local frames.",
  },
  {
    key: "router-gateway",
    objective: "Routing",
    prompt:
      "A host on 192.168.10.0/24 sends to 192.168.20.10. What is its usual next step?",
    options: [
      "Send to its configured local default gateway",
      "Broadcast the packet to every internet router",
      "Change its own IP to 192.168.20.10",
      "Ask its switch to rewrite the destination subnet",
    ],
    correctIndex: 0,
    explanation:
      "The destination is outside the local /24. The host sends toward a reachable gateway for routing.",
  },
  {
    key: "vlan-routing",
    objective: "VLANs and routing",
    prompt:
      "Two hosts use different VLANs on the same physical switch. What is needed for permitted IP traffic between their subnets?",
    options: [
      "Only a longer Ethernet cable",
      "A routing function between the VLANs",
      "The same MAC address on both hosts",
      "Turning off subnet masks",
    ],
    correctIndex: 1,
    explanation:
      "VLANs separate local broadcast domains. A router or routing-capable switch can connect their IP subnets under policy.",
  },
  {
    key: "dhcp-purpose",
    objective: "DHCP",
    prompt: "Which setting can a DHCP lease provide to a client?",
    options: [
      "A website's account password",
      "Its IP address, mask, gateway, and DNS resolver",
      "The server's source code",
      "A guarantee that the internet works",
    ],
    correctIndex: 1,
    explanation:
      "DHCP commonly supplies IP configuration, including address, mask, gateway, and resolver information.",
  },
  {
    key: "dns-purpose",
    objective: "DNS",
    prompt: "What is DNS doing when a browser looks up example.com?",
    options: [
      "Assigning the laptop's local IP address",
      "Replacing the laptop's gateway",
      "Returning name information such as an IP address record",
      "Confirming the web server accepts the user",
    ],
    correctIndex: 2,
    explanation:
      "DNS supplies records for names, such as A records for IPv4. It does not assign the client's address or authorize web access.",
  },
  {
    key: "dns-vs-dhcp-symptom",
    objective: "Network troubleshooting",
    prompt:
      "A device has a valid address and reaches a known IP, but a website name does not resolve. What should you inspect first?",
    options: [
      "CPU temperature",
      "The configured DNS resolver and its response",
      "The monitor cable",
      "The disk's free space",
    ],
    correctIndex: 1,
    explanation:
      "Working IP connectivity with failed name lookup points toward DNS configuration or resolution, though more evidence is needed.",
  },
  {
    key: "tcp-message-order",
    objective: "TCP connections",
    prompt: "What is the order of a normal TCP three-way handshake?",
    options: [
      "ACK → SYN → SYN-ACK",
      "SYN → ACK → SYN-ACK",
      "SYN → SYN-ACK → ACK",
      "DNS → HTTP → TLS",
    ],
    correctIndex: 2,
    explanation:
      "The client sends SYN, the server replies SYN-ACK, and the client acknowledges with ACK.",
  },
  {
    key: "tcp-port",
    objective: "TCP connections",
    prompt:
      "Why does a TCP connection need a destination port as well as an IP address?",
    options: [
      "The port identifies the service endpoint at that address",
      "The port replaces the subnet mask",
      "The port proves the user has logged in",
      "The port chooses a Wi-Fi channel",
    ],
    correctIndex: 0,
    explanation:
      "The IP address identifies a network destination; the destination port identifies the intended service on it.",
  },
  {
    key: "tcp-handshake-limit",
    objective: "TCP troubleshooting",
    prompt:
      "A TCP handshake to port 443 completes, but the web page fails. What remains possible?",
    options: [
      "The TCP connection never formed",
      "TLS or HTTP processing failed after TCP connected",
      "The server must be healthy",
      "The browser cannot know the destination IP",
    ],
    correctIndex: 1,
    explanation:
      "A completed TCP handshake verifies that connection setup succeeded, not TLS negotiation or application behavior.",
  },
];
