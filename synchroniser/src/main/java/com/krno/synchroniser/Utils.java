package com.krno.synchroniser;

import com.krno.synchroniser.gis.annotations.GisField;
import com.krno.synchroniser.map.entity.ObjectEntity;

import java.lang.reflect.Array;
import java.lang.reflect.Field;
import java.lang.reflect.ParameterizedType;
import java.util.HashMap;
import java.util.HashSet;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Utils {

    public static Integer interceptor(String str1, String str2){
        Pattern pattern = Pattern.compile("\s*([А-Я][а-я]*)\\s*[а-я\\s-0-9]*", Pattern.UNICODE_CHARACTER_CLASS);

        Matcher matcher = pattern.matcher(str1);
        if(!matcher.find())
            return 0;
        String part1 = matcher.group(1);

        matcher = pattern.matcher(str2);
        if(!matcher.find())
            return 0;
        String part2 = matcher.group(1);

        byte[] array1 = part1.toLowerCase().getBytes();
        byte[] array2 = part2.toLowerCase().getBytes();
        Integer len = array1.length > array2.length ? array2.length : array1.length;

        int Iter = 0;
        for(; Iter < len; Iter++)
            if(array1[Iter] != array2[Iter])
                break;;
        return Iter;
    }

    //-------------------------------------------------
    private static HashSet<Byte> toHashSet(byte[] array){
        HashSet<Byte> result = new HashSet<>();
        for(int Iter = 0; Iter < array.length; Iter++)
            result.add(array[Iter]);
        return result;
    }
}
