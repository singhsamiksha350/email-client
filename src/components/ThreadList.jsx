import { useState } from "react"

import {
  Box,
  Heading,
  Input,
  HStack,
  VStack,
  Text,
} from "@chakra-ui/react"

import { FiSearch, FiFilter } from "react-icons/fi"

const emails = [
  {
    id: 1,
    sender: "Eleanor Pena",
    initials: "EP",
    subject: "Weekly Sync Notes",
    time: "10:42 AM",
    preview: "Hey, here are the notes from our weekly sync meeting.",
    unread: true,
    avatarBg: "#E8E4FF",
    avatarColor: "#7567E8",
    body: "Hello here you are all having road the meeting to our ecosystem, continue to replace as detect content but short-minatv as them to do innovating the messant for important things. Thanks.",
  },
  {
    id: 2,
    sender: "Eleanor Pena",
    initials: "EP",
    subject: "Project Update",
    time: "10:42 AM",
    preview: "Here is the latest update on the project.",
    unread: false,
    avatarBg: "#DDEEFF",
    avatarColor: "#3780C8",
    body: "Here is the latest update on the project. Please review the changes and let me know your thoughts.",
  },
  {
    id: 3,
    sender: "Arlene McCoy",
    initials: "AM",
    subject: "Form running London",
    time: "Yesterday",
    preview: "The messages are meant to be reviewed.",
    unread: true,
    avatarBg: "#F0DFFF",
    avatarColor: "#9A4CC5",
    body: "The messages are meant to be reviewed before the next meeting.",
  },
  {
    id: 4,
    sender: "Eleanor Pena",
    initials: "EP",
    subject: "Meeting Follow-up",
    time: "Yesterday",
    preview: "Following up on the points discussed during the meeting.",
    unread: false,
    avatarBg: "#DDF4EA",
    avatarColor: "#31956A",
    body: "Following up on the points discussed during the meeting.",
  },
  {
    id: 5,
    sender: "Arlene McCoy",
    initials: "AM",
    subject: "Design Review",
    time: "Yesterday",
    preview: "Can you review the latest design changes?",
    unread: false,
    avatarBg: "#FFE6DA",
    avatarColor: "#D76B43",
    body: "Can you review the latest design changes and share your feedback?",
  },
  {
    id: 6,
    sender: "Eleanor Pena",
    initials: "EP",
    subject: "Weekly Planning",
    time: "Monday",
    preview: "Sharing the agenda for this week's planning session.",
    unread: false,
    avatarBg: "#FFF0D6",
    avatarColor: "#C88A21",
    body: "Sharing the agenda for this week's planning session.",
  },
]

function ThreadList({ onSelect, selectedEmail }) {
  const [searchQuery, setSearchQuery] = useState("")
  const [showUnreadOnly, setShowUnreadOnly] = useState(false)

  const filteredEmails = emails.filter((email) => {
    const query = searchQuery.toLowerCase().trim()

    const matchesSearch =
      !query ||
      email.sender.toLowerCase().includes(query) ||
      email.subject.toLowerCase().includes(query) ||
      email.preview.toLowerCase().includes(query)

    const matchesUnread =
      !showUnreadOnly || email.unread

    return matchesSearch && matchesUnread
  })

  return (
    <Box>
      <Heading
        size="md"
        mb="5"
        color="#25253A"
      >
        Thread List
      </Heading>

      {/* Search */}
      <HStack mb="3">
        <Box position="relative" w="100%">
          <Box
            position="absolute"
            left="4"
            top="50%"
            transform="translateY(-50%)"
            color="#8585A3"
            zIndex="1"
          >
            <FiSearch />
          </Box>

          <Input
            pl="11"
            placeholder="Search"
            h="42px"
            borderColor="#D9DCFF"
            bg="white"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </Box>
      </HStack>

      {/* Unread Filter */}
      <HStack
        as="button"
        type="button"
        display="inline-flex"
        px="3"
        py="1.5"
        mb="4"
        border="1px solid"
        borderColor={
          showUnreadOnly
            ? "#7567E8"
            : "#D9DCFF"
        }
        borderRadius="full"
        color="#7567E8"
        bg={
          showUnreadOnly
            ? "#F0EEFF"
            : "white"
        }
        fontSize="sm"
        fontWeight="600"
        gap="2"
        cursor="pointer"
        onClick={() =>
          setShowUnreadOnly((current) => !current)
        }
        _hover={{
          bg: "#F5F3FF",
        }}
      >
        <FiFilter size={14} />
        <Text>Unread</Text>
      </HStack>

      {/* Emails */}
      <VStack
        align="stretch"
        gap="0"
      >
        {filteredEmails.map((email) => {
          const selected =
            selectedEmail?.id === email.id

          return (
            <Box
              key={email.id}
              px="3"
              py="3"
              borderBottom="1px solid"
              borderColor="#E8E9F5"
              bg={
                selected
                  ? "#F0EEFF"
                  : email.unread
                  ? "#FAF9FF"
                  : "white"
              }
              borderLeft="3px solid"
              borderLeftColor={
                selected
                  ? "#7567E8"
                  : "transparent"
              }
              cursor="pointer"
              transition="all 0.15s ease"
              _hover={{
                bg: "#F5F3FF",
              }}
              onClick={() => onSelect(email)}
            >
              <HStack
                align="start"
                gap="3"
              >
                {/* Unread dot */}
                <Box
                  w="7px"
                  pt="7px"
                  flexShrink="0"
                >
                  {email.unread && (
                    <Box
                      w="6px"
                      h="6px"
                      borderRadius="full"
                      bg="#7567E8"
                    />
                  )}
                </Box>

                {/* Avatar */}
                <Box
                  w="38px"
                  h="38px"
                  flexShrink="0"
                  borderRadius="full"
                  bg={email.avatarBg}
                  color={email.avatarColor}
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  fontSize="12px"
                  fontWeight="700"
                >
                  {email.initials}
                </Box>

                {/* Content */}
                <Box
                  flex="1"
                  minW="0"
                >
                  <HStack
                    justify="space-between"
                    align="center"
                    gap="2"
                  >
                    <Text
                      fontSize="14px"
                      fontWeight={
                        email.unread ? "700" : "500"
                      }
                      color={
                        email.unread
                          ? "#25253A"
                          : "#4A4A68"
                      }
                      noOfLines={1}
                    >
                      {email.sender}
                    </Text>

                    <Text
                      fontSize="11px"
                      color="#8585A3"
                      flexShrink="0"
                    >
                      {email.time}
                    </Text>
                  </HStack>

                  <Text
                    mt="1"
                    fontSize="14px"
                    fontWeight={
                      email.unread ? "700" : "500"
                    }
                    color="#25253A"
                    noOfLines={1}
                  >
                    {email.subject}
                  </Text>

                  <Text
                    mt="1"
                    fontSize="12px"
                    color="#8585A3"
                    noOfLines={1}
                  >
                    {email.preview}
                  </Text>
                </Box>
              </HStack>
            </Box>
          )
        })}

        {/* No results */}
        {filteredEmails.length === 0 && (
          <Box
            py="10"
            textAlign="center"
          >
            <Text
              fontSize="14px"
              color="#8585A3"
            >
              No emails found.
            </Text>
          </Box>
        )}
      </VStack>
    </Box>
  )
}

export default ThreadList