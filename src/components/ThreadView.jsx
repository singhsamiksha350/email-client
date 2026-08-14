import { useState } from "react"

import {
  Box,
  Button,
  Heading,
  HStack,
  Text,
  Textarea,
  VStack,
} from "@chakra-ui/react"

import {
  FiArchive,
  FiMoreHorizontal,
  FiTrash2,
  FiCornerUpLeft,
  FiZap,
  FiEdit3,
} from "react-icons/fi"

import { generateAIResponse } from "../services/ai"

function ThreadView({ email }) {
  const [summary, setSummary] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const [reply, setReply] = useState("")
  const [sentReply, setSentReply] = useState("")
  const [replyMode, setReplyMode] = useState(false)

  const [aiReplyLoading, setAiReplyLoading] = useState(false)
  const [aiReplyError, setAiReplyError] = useState("")

  if (!email) {
    return (
      <Box>
        <Heading
          size="md"
          mb="5"
          color="#25253A"
        >
          Thread View
        </Heading>

        <Box
          minH="300px"
          bg="#FAFAFF"
          border="1px solid"
          borderColor="#D9DCFF"
          borderRadius="lg"
          display="flex"
          alignItems="center"
          justifyContent="center"
          flexDirection="column"
          gap="3"
        >
          <Text
            fontSize="42px"
            color="#C7C4E8"
          >
            ✉
          </Text>

          <Text
            color="#8585A3"
            fontSize="15px"
          >
            Select an email to read it.
          </Text>
        </Box>
      </Box>
    )
  }

  async function handleSummarize() {
    setLoading(true)
    setError("")

    try {
      const result = await generateAIResponse([
        {
          role: "system",
          content:
            "You are an email assistant. Summarize emails clearly and concisely. Give the user the key points and any important action items.",
        },
        {
          role: "user",
          content: `
Subject: ${email.subject}

Sender: ${email.sender}

Email:
${email.body}

Provide a short summary with the key points and action items.
          `,
        },
      ])

      setSummary(result)
    } catch (err) {
      console.error(err)
      setError("Unable to generate the summary.")
    } finally {
      setLoading(false)
    }
  }

  async function handleAIReply() {
    setAiReplyLoading(true)
    setAiReplyError("")
    setReplyMode(true)

    try {
      const result = await generateAIResponse([
        {
          role: "system",
          content:
            "You are an email assistant. Draft a concise, professional and natural reply to the email. Return only the reply text. Do not include a subject line.",
        },
        {
          role: "user",
          content: `
Subject: ${email.subject}

Sender: ${email.sender}

Email:
${email.body}

Write an appropriate reply to this email.
          `,
        },
      ])

      setReply(result)
    } catch (err) {
      console.error(err)
      setAiReplyError("Unable to generate an AI reply.")
    } finally {
      setAiReplyLoading(false)
    }
  }

  function handleSendReply() {
    if (!reply.trim()) return

    setSentReply(reply)
    setReply("")
    setReplyMode(false)
  }

  function handleReplyClick() {
    setReplyMode(true)
    setAiReplyError("")
  }

  return (
    <Box>
      {/* Header */}
      <HStack
        justify="space-between"
        mb="5"
      >
        <Heading
          size="md"
          color="#25253A"
        >
          Thread View
        </Heading>

        <HStack gap="2">
          <Button
            variant="ghost"
            size="sm"
            color="#4A4A68"
          >
            <FiArchive />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            color="#4A4A68"
          >
            <FiTrash2 />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            color="#4A4A68"
          >
            <FiMoreHorizontal />
          </Button>
        </HStack>
      </HStack>

      {/* Email */}
      <Box
        border="1px solid"
        borderColor="#D9DCFF"
        borderRadius="lg"
        bg="white"
        p="6"
      >
        {/* Subject */}
        <Heading
          size="lg"
          color="#25253A"
          mb="5"
        >
          {email.subject}
        </Heading>

        {/* Sender */}
        <HStack
          justify="space-between"
          align="start"
          mb="5"
        >
          <HStack gap="3">
            <Box
              w="42px"
              h="42px"
              borderRadius="full"
              bg={email.avatarBg || "#E8E4FF"}
              color={email.avatarColor || "#7567E8"}
              display="flex"
              alignItems="center"
              justifyContent="center"
              fontWeight="700"
              fontSize="13px"
            >
              {email.initials}
            </Box>

            <Box>
              <Text
                fontWeight="700"
                color="#25253A"
              >
                {email.sender}
              </Text>

              <Text
                fontSize="12px"
                color="#8585A3"
              >
                To: me
              </Text>
            </Box>
          </HStack>

          <Text
            fontSize="12px"
            color="#8585A3"
          >
            {email.time}
          </Text>
        </HStack>

        {/* AI Summary */}
        <Box
          mb="5"
          p="4"
          bg="#F8F7FF"
          border="1px solid"
          borderColor="#D9D4FF"
          borderRadius="lg"
        >
          <HStack
            justify="space-between"
            mb={summary ? "3" : "0"}
          >
            <HStack gap="2">
              <FiZap color="#7567E8" />

              <Text
                fontWeight="700"
                color="#4A4A68"
              >
                AI Summary
              </Text>
            </HStack>

            <Button
              size="sm"
              bg="#7567E8"
              color="white"
              onClick={handleSummarize}
              loading={loading}
              _hover={{
                bg: "#6254D5",
              }}
            >
              {loading ? "Generating..." : "Summarize"}
            </Button>
          </HStack>

          {error && (
            <Text
              mt="3"
              fontSize="13px"
              color="red.500"
            >
              {error}
            </Text>
          )}

          {summary && (
            <Text
              fontSize="13px"
              lineHeight="1.7"
              color="#4A4A68"
              whiteSpace="pre-wrap"
            >
              {summary}
            </Text>
          )}
        </Box>

        {/* Original Message */}
        <Box
          bg="#FAFAFF"
          borderRadius="md"
          p="5"
          mb="6"
        >
          <Text
            color="#4A4A68"
            lineHeight="1.8"
            fontSize="14px"
          >
            {email.body}
          </Text>
        </Box>

        {/* Sent Reply */}
        {sentReply && (
          <Box
            bg="#F8F7FF"
            border="1px solid"
            borderColor="#D9D4FF"
            borderRadius="md"
            p="4"
            mb="4"
          >
            <Text
              fontSize="13px"
              fontWeight="600"
              color="#4A4A68"
              mb="2"
            >
              Your reply
            </Text>

            <Text
              fontSize="14px"
              color="#4A4A68"
              whiteSpace="pre-wrap"
            >
              {sentReply}
            </Text>
          </Box>
        )}

        {/* Reply */}
        <VStack
          align="stretch"
          gap="3"
        >
          {!replyMode && (
            <HStack justify="flex-end">
              {/* AI Reply */}
              <Button
                variant="outline"
                borderColor="#D9D4FF"
                color="#7567E8"
                onClick={handleAIReply}
                loading={aiReplyLoading}
              >
                <FiEdit3 />
                <Text ml="2">
                  {aiReplyLoading
                    ? "Generating..."
                    : "AI Reply"}
                </Text>
              </Button>

              {/* Normal Reply */}
              <Button
                variant="outline"
                borderColor="#D9DCFF"
                color="#4A4A68"
                onClick={handleReplyClick}
              >
                <FiCornerUpLeft />
                <Text ml="2">
                  Reply
                </Text>
              </Button>
            </HStack>
          )}

          {replyMode && (
            <>
              {aiReplyError && (
                <Text
                  fontSize="13px"
                  color="red.500"
                >
                  {aiReplyError}
                </Text>
              )}

              <Textarea
                placeholder="Write a reply..."
                value={reply}
                onChange={(e) =>
                  setReply(e.target.value)
                }
                minH="100px"
                resize="vertical"
                bg="#FAFAFF"
                borderColor="#D9DCFF"
                _focus={{
                  borderColor: "#7567E8",
                  boxShadow:
                    "0 0 0 1px #7567E8",
                }}
              />

              <HStack justify="flex-end">
                <Button
                  variant="outline"
                  borderColor="#D9DCFF"
                  color="#4A4A68"
                  onClick={() => {
                    setReplyMode(false)
                    setAiReplyError("")
                  }}
                >
                  Cancel
                </Button>

                <Button
                  bg="#7567E8"
                  color="white"
                  onClick={handleSendReply}
                  _hover={{
                    bg: "#6254D5",
                  }}
                >
                  Send Reply
                </Button>
              </HStack>
            </>
          )}
        </VStack>
      </Box>
    </Box>
  )
}

export default ThreadView