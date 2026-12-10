import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSetAtom, useAtomValue } from 'jotai';
import { fetchMessageAtom, isMessageLoadingAtom } from '@atoms/messages';
import { useTranslation } from 'react-i18next';
import { QUESTIONS_API_ENDPOINT } from '@utils/api';
import { Question } from '../types/question';
import { rootAttributesAtom } from '@atoms/rootAttributes';
import clsx from 'clsx';

const variantsContainer = {
  hidden: { opacity: 0, height: 0 },
  visible: { opacity: 1, height: 'auto' },
  exit: { opacity: 0, height: 0 },
};

const variantsQuestion = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 },
};

const BubbleQuestions: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isHidden, setIsHidden] = useState(false);
  const setFetchMessage = useSetAtom(fetchMessageAtom);
  const isMessageLoading = useAtomValue(isMessageLoadingAtom);
  const { questionsTitle, isFloating: isFloatingAttr } = useAtomValue(rootAttributesAtom);
  const { t } = useTranslation();
  const isFloating = !!isFloatingAttr;

  useEffect(() => {
    const fetchQuestions = async () => {
      const response = await fetch(QUESTIONS_API_ENDPOINT);
      const data = await response.json();
      if (response.ok && data.questions) {
        setQuestions(data.questions as Question[]);
      }
    };

    if (QUESTIONS_API_ENDPOINT) {
      fetchQuestions();
    }
  }, []);

  if (questions.length === 0) {
    return null;
  }

  return (
    <AnimatePresence>
      {questions.length > 0 && !isHidden ? (
        <motion.div
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={variantsContainer}
          className="flex flex-col gap-2"
        >
          {!isFloating && (
            <h3 className="text-base md:text-lg font-bold mb-[12px]">{questionsTitle || t('questions.title')}</h3>
          )}

          <motion.ul
            className={clsx('list-none flex flex-col pl-0', {
              'gap-[12px]': !isFloating,
              'gap-2': isFloating,
              'mt-3 ps-3': isFloating,
            })}
          >
            {questions.map((question, index) => (
              <motion.li
                key={question.id}
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={variantsQuestion}
                transition={{ delay: index * 0.1 }}
              >
                <button
                  className={clsx(
                    'group flex items-center gap-[16px] bg-[#FFFFFF] hover:bg-primary text-[rgb(0,90,115)] hover:text-white text-start rounded-md font-semibold border border-primary transition-colors duration-200  disabled:opacity-50 disabled:cursor-not-allowed focus:bg-primary focus:text-white w-full',
                    {
                      'px-[12px] py-[12px] md:px-[20px] md:py-[14px] text-[16px] leading-6 rounded': !isFloating,
                      'px-3 md:px-6 py-2 text-[16px] leading-6': isFloating,
                    },
                  )}
                  onClick={() => {
                    setFetchMessage({ message: question.text, focusResponse: true });
                    setIsHidden(true);
                  }}
                  disabled={isMessageLoading}
                >
                  <span className="grow">{question.text}</span>
                  {!isFloating && (
                    <span className="w-6 h-6 shrink-0 group-hover:stroke-white stroke-primary">
                      <svg viewBox="0 0 24 24">
                        <path d="m13.9 5.4-.7.7 5.3 5.4H3v1h15.5l-5.3 5.4.7.7 6.6-6.6-6.6-6.6z"></path>
                      </svg>
                    </span>
                  )}
                </button>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default React.memo(BubbleQuestions);
