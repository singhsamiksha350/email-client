import { useState } from "react"
import { Box, Flex, Input } from "@chakra-ui/react"

import Sidebar from "./components/Sidebar"
import ThreadList from "./components/ThreadList"
import ThreadView from "./components/ThreadView"

function App() {
  const [selectedEmail, setSelectedEmail] = useState(null)

  return (
    <Box minH="100vh" bg="#FFFFFF">

      {/* TOP BAR */}
      <Flex
        h="64px"
        align="center"
        px="5"
        gap="6"
        borderBottom="1px solid"
        borderColor="#E1E3F5"
      >
        <Box
          w="180px"
          flexShrink="0"
          fontSize="20px"
          fontWeight="700"
          color="#25253A"
        >
          Email Client
        </Box>

        <Input
          flex="1"
          h="40px"
          placeholder="Search emails..."
          borderColor="#D9DCFF"
          borderRadius="md"
          fontSize="14px"
          _focus={{
            borderColor: "#7567E8",
            boxShadow: "0 0 0 1px #7567E8",
          }}
        />
      </Flex>

      {/* MAIN */}
      <Flex minH="calc(100vh - 64px)">

        {/* SIDEBAR */}
        <Box
          w="180px"
          flexShrink="0"
          borderRight="1px solid"
          borderColor="#E1E3F5"
        >
          <Sidebar />
        </Box>

        {/* THREAD LIST */}
        <Box
          w="330px"
          flexShrink="0"
          borderRight="1px solid"
          borderColor="#E1E3F5"
          p="4"
        >
          <ThreadList
            onSelect={setSelectedEmail}
            selectedEmail={selectedEmail}
          />
        </Box>

        {/* THREAD VIEW */}
        <Box
          flex="1"
          minW="0"
          p="5"
        >
          <ThreadView email={selectedEmail} />
        </Box>

      </Flex>
    </Box>
  )
}

export default App