package expo.modules.godbotnative

import java.text.Normalizer

// These fields stay on the device. A visible caption can belong to an icon
// inside a clickable container, and the action can be named only on that icon.
internal data class PhoneControlText(
  val labels: List<String>,
  val resource: String?,
  val actions: List<String>
)

internal object PhoneActionGuard {
  private val invisible = Regex("[\\p{Cf}\\p{Z}\\s\\p{P}]+")
  private val consequential = Regex(
    "send|submit|confirm|authori[sz]e|approve|grant|allow|install|publish|delete|purchase|buynow|placeorder|subscribe|signup|signout|" +
      "post(?:your|a|the)?(?:comment|reply|note|message|now|to)|commentpost|replypost|addcomment|writecomment|leaveacomment|addreply|repost|shareto|" +
      "發送|发送|发出|發出|送出|傳送|传送|提交|确认|確認|同意|允许|允許|授權|授权|安装|安裝|发布|發[布佈]|发表|發表|" +
      "发帖|發帖|转发|轉發|写评论|寫評論|发评论|發評論|添加评论|新增評論|回覆|回复|刪除|删除|移除|清空|购买|購買|下[单單]|订阅|訂閱|注册|註冊"
  )
  private val button = Regex("(?:btn|button|action|iv|tv)?(?:post|comment|reply|share|轉貼|分享|评论|評論|留言)(?:btn|button|action|now|按钮|按鈕)?")
  private val destructive = Regex("(?:^|[^a-z])(?:remove|erase|pay|post)(?:$|[^a-z])")
  private val postContent = Regex("post(?:card|title|content|detail|list|image|header|container|item|body|description|text|view)")
  // Match entire captions, not a story title containing “like” or “关注”.
  // Android view IDs can instead carry the verb as one snake/camel-case token.
  private val social = Regex(
    "[+＋]?(?:点击|點擊|立即|已|未|加入|取消|已取消|tapto|clickto|addto|removefrom)?(?:[0-9]+[kw万萬]?)?" +
      "(?:(?:点|點|按)?[赞讚贊]|[关關]注|收藏|喜欢|喜歡|(?:un)?(?:like|follow|favou?rite|bookmark)|liked|following|favou?rited)" +
      "(?:作者|用户|用戶|笔记|筆記|此贴|此帖|他|她|ta|thispost|thisnote|author|user|s)?(?:[0-9]+[kw万萬]?)?(?:按钮|按鈕|button)?"
  )
  private val socialId = Regex("(?:^|[^a-z])(?:un)?(?:like|follow|favou?rite|bookmark|collect|praise|thumbsup)(?:$|[^a-z])")
  private val composer = Regex("comment|reply|评论|評論|留言|说点什么|說點什麼|说点啥|說點啥|写下你的|寫下你的")
  private val camel = Regex("([a-z])([A-Z])")

  private fun guarded(raw: String, typing: Boolean, resource: Boolean = false): Boolean {
    val normalized = Normalizer.normalize(raw, Normalizer.Form.NFKC)
    val words = camel.replace(normalized.filterNot { it.category == CharCategory.FORMAT }, "$1 $2").lowercase()
    val compact = invisible.replace(words, "")
    if (resource && postContent.matches(compact)) return false
    if (!typing && (social.matches(compact) || resource && socialId.containsMatchIn(words))) return true
    return consequential.containsMatchIn(compact) || button.matches(compact) ||
      destructive.containsMatchIn(words) || typing && composer.containsMatchIn(compact)
  }

  // Only classify the control being operated. Nearby Send buttons must not
  // disable reading a feed, scrolling or searching. Never type a comment on
  // behalf of a user, even if the app submits as text changes.
  fun requiresUser(controls: List<PhoneControlText>, typing: Boolean, parents: List<PhoneControlText> = emptyList()): Boolean {
    val labels = controls.flatMap { it.labels }
    // An outer card title cannot identify an unlabelled nested icon.
    if (labels.all { it.isBlank() } || guarded(labels.joinToString(""), typing)) return true
    return (controls + parents).any { control ->
      control.labels.any { guarded(it, typing) } ||
        control.resource?.substringAfterLast('/')?.let { guarded(it, typing, resource = true) } == true ||
        control.actions.any { guarded(it, typing) }
    }
  }
}
