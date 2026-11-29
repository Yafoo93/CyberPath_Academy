// Original CyberPath diagnostic questions. These assess only our five internal skills.
export const networkDiagnosticBank = [
  {
    key: "diagnostic-ipv4-gateway", objective: "ipv4", lessonSlug: "ipv4-and-subnetting",
    prompt: "A computer is 192.168.4.20/24 and must reach another network. Which gateway address is plausible on its local network?",
    options: ["192.168.4.1", "192.168.5.1", "10.0.0.1", "192.168.4.20"], correctIndex: 0,
    explanation: "The gateway must be another device on the computer's local subnet. 192.168.4.1 shares its /24 network; .20 is the computer itself.",
  },
  {
    key: "diagnostic-ipv4-mask", objective: "ipv4", lessonSlug: "ipv4-and-subnetting",
    prompt: "Which subnet mask represents a /24 IPv4 prefix?",
    options: ["255.255.0.0", "255.255.255.0", "255.255.255.128", "255.0.0.0"], correctIndex: 1,
    explanation: "A /24 prefix has 24 network bits, shown as three 255 octets followed by a zero octet.",
  },
  {
    key: "diagnostic-layers-encapsulation", objective: "layers", lessonSlug: "osi-and-tcp-ip",
    prompt: "When a browser sends data, which layer adds TCP port numbers before IP addresses are added?",
    options: ["Application", "Transport", "Internet", "Link"], correctIndex: 1,
    explanation: "The transport layer adds TCP source and destination ports. The internet layer then adds IP addresses.",
  },
  {
    key: "diagnostic-layers-link", objective: "layers", lessonSlug: "osi-and-tcp-ip",
    prompt: "A frame crosses one Ethernet link. Which address does the link layer use to deliver it on that link?",
    options: ["URL", "DNS name", "MAC address", "TCP port"], correctIndex: 2,
    explanation: "Ethernet uses MAC addresses for delivery on the current local link. IP addresses guide delivery across networks.",
  },
  {
    key: "diagnostic-devices-switch", objective: "devices", lessonSlug: "switches-and-routers",
    prompt: "Two computers are on the same LAN. Which device normally forwards frames between their switch ports?",
    options: ["Switch", "Router", "DNS server", "DHCP server"], correctIndex: 0,
    explanation: "A switch forwards frames within a LAN using its learned MAC address table.",
  },
  {
    key: "diagnostic-devices-router", objective: "devices", lessonSlug: "switches-and-routers",
    prompt: "A packet must travel from one IP network to another. Which device chooses the next network path?",
    options: ["Local switch", "Router", "Keyboard", "Access cable"], correctIndex: 1,
    explanation: "Routers forward IP packets between networks according to routing information.",
  },
  {
    key: "diagnostic-services-dns", objective: "services", lessonSlug: "dns-and-dhcp",
    prompt: "A learner enters example.com in a browser. Which service normally finds the corresponding IP address?",
    options: ["DHCP", "DNS", "NTP", "ARP"], correctIndex: 1,
    explanation: "DNS resolves domain names to addresses. DHCP usually supplies a device's network configuration.",
  },
  {
    key: "diagnostic-services-dhcp", objective: "services", lessonSlug: "dns-and-dhcp",
    prompt: "A new laptop joins a LAN and receives an IP address, mask, and default gateway automatically. Which service supplied them?",
    options: ["DNS", "HTTP", "DHCP", "SSH"], correctIndex: 2,
    explanation: "DHCP can lease an IP address and provide settings such as the subnet mask and default gateway.",
  },
  {
    key: "diagnostic-tcp-syn", objective: "tcp", lessonSlug: "tcp-handshake",
    prompt: "Which message normally starts a TCP three-way handshake?",
    options: ["ACK", "SYN", "FIN", "DNS query"], correctIndex: 1,
    explanation: "The client starts a TCP connection by sending SYN, followed by SYN-ACK from the server and ACK from the client.",
  },
  {
    key: "diagnostic-tcp-port", objective: "tcp", lessonSlug: "tcp-handshake",
    prompt: "A server hosts HTTPS and SSH on one IP address. What helps TCP deliver each connection to the right service?",
    options: ["Subnet mask", "MAC vendor", "Destination port", "Cable length"], correctIndex: 2,
    explanation: "TCP destination ports identify the receiving service on a host; HTTPS commonly uses 443 and SSH commonly uses 22.",
  },
];
