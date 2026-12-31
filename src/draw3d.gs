proc sort_faces {
    local n = length f_ord;
    local i = 2;
    local j = 0;
    local key_idx = 0;
    local key_d = 0;
    local prev_idx = 0;
    local placed = 0;
    until i > n {
        key_idx = f_ord[i];
        key_d = f_dist[key_idx];
        j = i - 1;
        placed = 0;
        until j < 1 or placed == 1 {
            prev_idx = f_ord[j];
            if f_dist[prev_idx] < key_d {
                f_ord[j + 1] = prev_idx;
                j -= 1;
            } else {
                f_ord[j + 1] = key_idx;
                placed = 1;
            }
        }
        if placed == 0 { f_ord[1] = key_idx; }
        i += 1;
    }
}

proc fill_tri ax, ay, bx, by, cx, cy {
    if ($ax < -244 and $bx < -244 and $cx < -244) { stop_this_script; }
    if ($ax > 244 and $bx > 244 and $cx > 244) { stop_this_script; }
    if ($ay < -184 and $by < -184 and $cy < -184) { stop_this_script; }
    if ($ay > 184 and $by > 184 and $cy > 184) { stop_this_script; }
    local x0 = $ax;
    local y0 = $ay;
    local x1 = $bx;
    local y1 = $by;
    local x2 = $cx;
    local y2 = $cy;
    local tx = 0;
    local ty = 0;
    if y0 > y1 { tx = x0; x0 = x1; x1 = tx; ty = y0; y0 = y1; y1 = ty; }
    if y1 > y2 { tx = x1; x1 = x2; x2 = tx; ty = y1; y1 = y2; y2 = ty; }
    if y0 > y1 { tx = x0; x0 = x1; x1 = tx; ty = y0; y0 = y1; y1 = ty; }
    local lx = 0;
    local rx = 0;
    if y2 - y0 < 0.5 {
        if y0 >= -182 and y0 <= 182 {
            lx = x0; rx = x0;
            if x1 < lx { lx = x1; }
            if x1 > rx { rx = x1; }
            if x2 < lx { lx = x2; }
            if x2 > rx { rx = x2; }
            if lx < -244 { lx = -244; } elif lx > 244 { lx = 244; }
            if rx < -244 { rx = -244; } elif rx > 244 { rx = 244; }
            goto lx, y0; pen_down; goto rx, y0; pen_up;
        }
        stop_this_script;
    }
    local inv02 = 1 / (y2 - y0);
    local ys = 0;
    local ye = 0;
    local inv_seg = 0;
    local cur_y = 0;
    if y1 - y0 >= 0.5 {
        ys = y0; if ys < -182 { ys = -182; }
        ye = y1; if ye > 182 { ye = 182; }
        inv_seg = 1 / (y1 - y0);
        cur_y = ys;
        until cur_y > ye {
            lx = x0 + (x2 - x0) * ((cur_y - y0) * inv02);
            rx = x0 + (x1 - x0) * ((cur_y - y0) * inv_seg);
            if not ((lx < -244 and rx < -244) or (lx > 244 and rx > 244)) {
                if lx < -244 { lx = -244; } elif lx > 244 { lx = 244; }
                if rx < -244 { rx = -244; } elif rx > 244 { rx = 244; }
                goto lx, cur_y; pen_down; goto rx, cur_y; pen_up;
            }
            cur_y += 2;
        }
    }
    if y2 - y1 >= 0.5 {
        ys = y1; if ys < -182 { ys = -182; }
        ye = y2; if ye > 182 { ye = 182; }
        inv_seg = 1 / (y2 - y1);
        cur_y = ys;
        until cur_y > ye {
            lx = x0 + (x2 - x0) * ((cur_y - y0) * inv02);
            rx = x1 + (x2 - x1) * ((cur_y - y1) * inv_seg);
            if not ((lx < -244 and rx < -244) or (lx > 244 and rx > 244)) {
                if lx < -244 { lx = -244; } elif lx > 244 { lx = 244; }
                if rx < -244 { rx = -244; } elif rx > 244 { rx = 244; }
                goto lx, cur_y; pen_down; goto rx, cur_y; pen_up;
            }
            cur_y += 2;
        }
    }
}

proc draw_all_faces {
    local n = length f_ord;
    local i = 1;
    local f = 0;
    local sv = 0;
    local cnt = 0;
    local k = 0;
    repeat n {
        f = f_ord[i];
        sv = f_start[f];
        cnt = f_cnt[f];
        set_pen_color f_col[f];
        set_pen_size 2.6;
        fill_tri v_sx[sv], v_sy[sv], v_sx[sv + 1], v_sy[sv + 1], v_sx[sv + 2], v_sy[sv + 2];
        if cnt >= 4 {
            fill_tri v_sx[sv], v_sy[sv], v_sx[sv + 2], v_sy[sv + 2], v_sx[sv + 3], v_sy[sv + 3];
        }
        if cnt >= 5 {
            fill_tri v_sx[sv], v_sy[sv], v_sx[sv + 3], v_sy[sv + 3], v_sx[sv + 4], v_sy[sv + 4];
        }
        if f_type[f] == 1 and cnt == 4 {
            set_pen_color 0x8F5B28;
            set_pen_size 1.6;
            goto v_sx[sv], v_sy[sv]; pen_down; goto v_sx[sv + 2], v_sy[sv + 2]; pen_up;
            goto v_sx[sv + 1], v_sy[sv + 1]; pen_down; goto v_sx[sv + 3], v_sy[sv + 3]; pen_up;
        }
        if f_edge[f] >= 0 {
            set_pen_color f_edge[f];
            set_pen_size 1.3;
            goto v_sx[sv], v_sy[sv];
            pen_down;
            k = 1;
            repeat cnt - 1 {
                goto v_sx[sv + k], v_sy[sv + k];
                k += 1;
            }
            goto v_sx[sv], v_sy[sv];
            pen_up;
        }
        i += 1;
    }
}proc sort_faces {
    local n = length f_ord;
    local i = 2;
    local j = 0;
    local key_idx = 0;
    local key_d = 0;
    local prev_idx = 0;
    local placed = 0;
    until i > n {
        key_idx = f_ord[i];
        key_d = f_dist[key_idx];
        j = i - 1;
        placed = 0;
        until j < 1 or placed == 1 {
            prev_idx = f_ord[j];
            if f_dist[prev_idx] < key_d {
                f_ord[j + 1] = prev_idx;
                j -= 1;
            } else {
                f_ord[j + 1] = key_idx;
                placed = 1;
            }
        }
        if placed == 0 { f_ord[1] = key_idx; }
        i += 1;
    }
}

proc fill_tri ax, ay, bx, by, cx, cy {
    if ($ax < -244 and $bx < -244 and $cx < -244) { stop_this_script; }
    if ($ax > 244 and $bx > 244 and $cx > 244) { stop_this_script; }
    if ($ay < -184 and $by < -184 and $cy < -184) { stop_this_script; }
    if ($ay > 184 and $by > 184 and $cy > 184) { stop_this_script; }
    local x0 = $ax;
    local y0 = $ay;
    local x1 = $bx;
    local y1 = $by;
    local x2 = $cx;
    local y2 = $cy;
    local tx = 0;
    local ty = 0;
    if y0 > y1 { tx = x0; x0 = x1; x1 = tx; ty = y0; y0 = y1; y1 = ty; }
    if y1 > y2 { tx = x1; x1 = x2; x2 = tx; ty = y1; y1 = y2; y2 = ty; }
    if y0 > y1 { tx = x0; x0 = x1; x1 = tx; ty = y0; y0 = y1; y1 = ty; }
    local lx = 0;
    local rx = 0;
    if y2 - y0 < 0.5 {
        if y0 >= -182 and y0 <= 182 {
            lx = x0;
            rx = x0;
            if x1 < lx { lx = x1; }
            if x1 > rx { rx = x1; }
            if x2 < lx { lx = x2; }
            if x2 > rx { rx = x2; }
            if lx < -244 { lx = -244; } elif lx > 244 { lx = 244; }
            if rx < -244 { rx = -244; } elif rx > 244 { rx = 244; }
            goto lx, y0;
            pen_down;
            goto rx, y0;
            pen_up;
        }
