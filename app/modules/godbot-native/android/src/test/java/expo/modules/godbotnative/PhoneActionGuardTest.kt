package expo.modules.godbotnative

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class PhoneActionGuardTest {
  private fun control(label: String = "", id: String? = null, action: String? = null) =
    PhoneControlText(listOf(label), id?.let { "example.social:id/$it" }, listOfNotNull(action))

  @Test fun publicActionsNeedTheOwner() {
    for (label in listOf("发送", "發送", "发 送", "送出", "传送", "发表", "发布笔记", "發佈", "评论", "回复", "提交",
        "Post", "Post your comment", "Reply", "Submit comment", "Send", "Repost", "ＳＥＮＤ", "S\u200be\u200bnd",
        "Subscribe", "Delete", "Buy now", "Pay", "Allow", "Confirm", "确认支付", "删除", "同意")) {
      assertTrue(label, PhoneActionGuard.requiresUser(listOf(control(label)), false))
    }
  }

  @Test fun checksEntireButtonIncludingIconIdsAndActionDescriptions() {
    val child = control("Go")
    for (parent in listOf(control(id = "sendComment"), control(id = "btn_post"), control(id = "comment_submit"),
        control(id = "replyPostButton"), control(action = "发表"), control(action = "Publish"),
        control("X".repeat(200) + "发送"))) {
      assertTrue(parent.toString(), PhoneActionGuard.requiresUser(listOf(parent, child), false))
      assertTrue(parent.toString(), PhoneActionGuard.requiresUser(listOf(child, parent), false))
      assertTrue(parent.toString(), PhoneActionGuard.requiresUser(listOf(child), false, listOf(parent)))
    }
    assertTrue(PhoneActionGuard.requiresUser(listOf(control("发"), control("送")), false))
    assertTrue(PhoneActionGuard.requiresUser(listOf(control()), false))
    assertTrue(PhoneActionGuard.requiresUser(listOf(control()), false, listOf(control("AI topics"))))
  }

  @Test fun socialActionsRequireHandoffEvenOnTheParent() {
    val child = control("42")
    for (label in listOf("点赞", "赞", "讚", "點讚", "未点赞", "关注", "+ 关注", "关注作者", "已关注", "取消关注",
        "收藏", "加入收藏", "收藏 2.3万", "Like", "Follow", "Favorite", "Favourite", "Bookmark",
        "Unfollow", "Like this post", "点\u200b赞", "关\u2060注", "L\u200bi\u200bke", "Ｆｏｌｌｏｗ")) {
      assertTrue(label, PhoneActionGuard.requiresUser(listOf(control(label)), false))
      assertTrue(label, PhoneActionGuard.requiresUser(listOf(child), false, listOf(control(label))))
      assertTrue(label, PhoneActionGuard.requiresUser(listOf(control("Go", action = label)), false))
    }
    for (id in listOf("btn_like", "followButton", "ivFavorite", "icon_collect", "note_favourite_btn", "userFo\u200bllowIcon")) {
      assertTrue(id, PhoneActionGuard.requiresUser(listOf(child), false, listOf(control(id = id))))
    }
    for (title in listOf("我关注的 AI 技术", "值得收藏的推荐清单", "点赞率与曝光量", "What AI feels like",
        "Follow the data", "My favorite AI tools", "Collect ideas")) {
      assertFalse(title, PhoneActionGuard.requiresUser(listOf(control(title, "post_title")), false))
    }
  }

  @Test fun neverTypesIntoCommentComposers() {
    for (field in listOf(control("说点什么…"), control("寫評論"), control("Add a comment"),
        control("Text", "et_comment"), control("Text", "replyInput"))) {
      assertTrue(field.toString(), PhoneActionGuard.requiresUser(listOf(field), true))
    }
  }

  @Test fun canBrowseAndSearchWithoutActivatingAComposer() {
    for (item in listOf(control("搜索", "search_btn"), control("查看 12 条评论", "comment_count"),
        control("AI topics", "post_title"), control("See all comments"), control("Mark"), control("Private form"))) {
      assertFalse(item.toString(), PhoneActionGuard.requiresUser(listOf(item), false))
    }
    for (field in listOf(control("Search", "searchInput"), control("搜索"), control("Note"))) {
      assertFalse(field.toString(), PhoneActionGuard.requiresUser(listOf(field), true))
    }
  }
}
