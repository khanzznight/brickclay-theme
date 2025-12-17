(function($) {
  'use strict';

  $(document).ready(function() {
    // Handle FAQ accordion toggle
    $('.faq-question').on('click', function() {
      var $faqItem = $(this).closest('.faq-item');
      var $faqAnswer = $faqItem.find('.faq-answer');
      var isActive = $faqItem.hasClass('active');

      // Close all other FAQ items
      $('.faq-item').removeClass('active');
      $('.faq-answer').css('max-height', '0');

      // Toggle current item
      if (!isActive) {
        $faqItem.addClass('active');
        var answerHeight = $faqAnswer[0].scrollHeight;
        $faqAnswer.css('max-height', answerHeight + 'px');
      }
    });

    // Set initial state for active item
    var $activeItem = $('.faq-item.active');
    if ($activeItem.length) {
      var $activeAnswer = $activeItem.find('.faq-answer');
      var activeHeight = $activeAnswer[0].scrollHeight;
      $activeAnswer.css('max-height', activeHeight + 'px');
    }
  });

})(jQuery);

