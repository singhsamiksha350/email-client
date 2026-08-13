import {
  Box,
  Button,
  Heading,
  VStack,
  HStack,
  Text,
} from "@chakra-ui/react"

import {
  FiMail,
  FiPlus,
  FiInbox,
  FiStar,
  FiSend,
  FiFileText,
  FiArchive,
  FiTrash2,
  FiSettings,
} from "react-icons/fi"

function Sidebar() {
  const items = [
    { icon: FiInbox, label: "Inbox", count: 4 },
    { icon: FiStar, label: "Starred" },
    { icon: FiSend, label: "Sent" },
    { icon: FiFileText, label: "Drafts" },
    { icon: FiArchive, label: "Archive" },
    { icon: FiTrash2, label: "Trash" },
  ]

  return (
    <Box
      h="100%"
      bg="#F7F8FF"
      p="4"
    >
      {/* Logo */}
      <HStack gap="2" mb="5">
        <Box
          w="30px"
          h="30px"
          bg="#7567E8"
          borderRadius="md"
          display="flex"
          alignItems="center"
          justifyContent="center"
          color="white"
        >
          <FiMail size={16} />
        </Box>

        <Heading
          size="sm"
          color="#25253A"
        >
          Company Mail
        </Heading>
      </HStack>

      {/* Compose */}
      <Button
        w="100%"
        h="36px"
        bg="#7567E8"
        color="white"
        borderRadius="md"
        mb="5"
        fontSize="13px"
        _hover={{
          bg: "#6254D5",
        }}
      >
        <FiPlus />
        <Text ml="2">
          Compose
        </Text>
      </Button>

      {/* Navigation */}
      <VStack
        align="stretch"
        gap="1"
      >
        {items.map((item, index) => {
          const Icon = item.icon

          return (
            <HStack
              key={item.label}
              h="36px"
              px="2"
              borderRadius="md"
              bg={
                index === 0
                  ? "#E4E2FF"
                  : "transparent"
              }
              color={
                index === 0
                  ? "#5E50D6"
                  : "#4A4A68"
              }
              gap="2"
              cursor="pointer"
              transition="all 0.15s"
              _hover={{
                bg: "#ECEBFF",
                color: "#5E50D6",
              }}
            >
              <Icon size={16} />

              <Text
                fontSize="13px"
                fontWeight={index === 0 ? "600" : "400"}
                flex="1"
              >
                {item.label}
              </Text>

              {item.count && (
                <Box
                  minW="20px"
                  h="20px"
                  px="1.5"
                  borderRadius="full"
                  bg="#7567E8"
                  color="white"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  fontSize="10px"
                  fontWeight="700"
                >
                  {item.count}
                </Box>
              )}
            </HStack>
          )
        })}
      </VStack>

      {/* Settings */}
      <HStack
        mt="8"
        h="36px"
        px="2"
        gap="2"
        color="#4A4A68"
        cursor="pointer"
        _hover={{
          bg: "#ECEBFF",
          color: "#5E50D6",
        }}
        borderRadius="md"
      >
        <FiSettings size={16} />

        <Text fontSize="13px">
          Settings
        </Text>
      </HStack>
    </Box>
  )
}

export default Sidebar